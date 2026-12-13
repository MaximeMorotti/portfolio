// Promotion: sends to production the newest Worker version that passed staging.
// Run by .github/workflows/promotion.yml, never by hand on a laptop.
// Needs GITHUB_TOKEN (actions: read), GITHUB_REPOSITORY, CLOUDFLARE_API_TOKEN and
// CLOUDFLARE_ACCOUNT_ID. It never builds: it only moves traffic to a version that
// the `deploy` job of the CI already uploaded and tested.
import { execFileSync } from 'node:child_process'
import { fileURLToPath } from 'node:url'
import { choosePromotion, type DeployResult, type PipelineRun } from './choose.ts'

const RUNS_TO_READ = 20

const repository = required('GITHUB_REPOSITORY')
const token = required('GITHUB_TOKEN')

function required(name: string): string {
  const value = process.env[name]
  if (!value) throw new Error(`Missing environment variable ${name}`)
  return value
}

async function github<T>(path: string): Promise<T> {
  const response = await fetch(`https://api.github.com/repos/${repository}${path}`, {
    headers: { authorization: `Bearer ${token}`, accept: 'application/vnd.github+json' },
  })
  if (!response.ok) throw new Error(`GitHub ${path}: ${response.status}`)
  return (await response.json()) as T
}

type GitHubRun = { id: number; run_number: number; head_sha: string }
type GitHubJob = { name: string; status: string; conclusion: string | null }

// The last CI runs of pushes on main, newest first, with their `deploy` job result.
async function recentRuns(): Promise<PipelineRun[]> {
  const { workflow_runs } = await github<{ workflow_runs: GitHubRun[] }>(
    `/actions/workflows/ci.yml/runs?branch=main&event=push&per_page=${RUNS_TO_READ}`,
  )
  return Promise.all(
    workflow_runs.map(async (run) => {
      const { jobs } = await github<{ jobs: GitHubJob[] }>(`/actions/runs/${run.id}/jobs`)
      return { number: run.run_number, sha: run.head_sha, deploy: deployResult(jobs) }
    }),
  )
}

function deployResult(jobs: GitHubJob[]): DeployResult {
  const deploy = jobs.find((job) => job.name === 'deploy')
  if (!deploy) return 'missing'
  if (deploy.status !== 'completed') return 'pending'
  if (deploy.conclusion === 'success') return 'success'
  if (deploy.conclusion === 'skipped') return 'skipped'
  if (deploy.conclusion === 'cancelled') return 'cancelled'
  return 'failure'
}

// Wrangler's own entry file, from the pinned package (package.json): launched with the
// running Node, so nothing is looked up in PATH. Wrangler reads the Cloudflare secrets
// from the environment.
const WRANGLER = fileURLToPath(
  new URL('../../node_modules/wrangler/bin/wrangler.js', import.meta.url),
)

function wrangler(...args: string[]): string {
  return execFileSync(process.execPath, [WRANGLER, ...args], { encoding: 'utf8' })
}

type CloudflareVersion = {
  id: string
  metadata: { created_on: string }
  annotations?: Record<string, string>
}

// The SHA of the version that takes most of the production traffic (its tag).
function liveSha(): string | undefined {
  const deployment = JSON.parse(wrangler('deployments', 'status', '--json')) as {
    versions: { version_id: string; percentage: number }[]
  }
  const [main] = [...deployment.versions].sort((a, b) => b.percentage - a.percentage)
  if (!main) return undefined
  const version = JSON.parse(wrangler('versions', 'view', main.version_id, '--json'))
  return (version as CloudflareVersion).annotations?.['workers/tag']
}

// The newest uploaded version tagged with this SHA (re-running `deploy` uploads it again).
function versionIdFor(sha: string): string {
  const versions = JSON.parse(wrangler('versions', 'list', '--json')) as CloudflareVersion[]
  const [newest] = versions
    .filter((version) => version.annotations?.['workers/tag'] === sha)
    .sort((a, b) => b.metadata.created_on.localeCompare(a.metadata.created_on))
  if (!newest) throw new Error(`No uploaded Worker version is tagged ${sha}`)
  return newest.id
}

const short = (run: PipelineRun) => `run #${run.number} (${run.sha.slice(0, 7)})`

const choice = choosePromotion(await recentRuns(), liveSha())

for (const { run, reason } of choice.skipped) console.log(`Skipped ${short(run)}: ${reason}`)

if ('none' in choice) {
  console.log(`No run among the last ${RUNS_TO_READ} passed staging: production is unchanged.`)
} else if ('alreadyLive' in choice) {
  console.log(`Took ${short(choice.alreadyLive)}: already in production, nothing to do.`)
} else {
  const versionId = versionIdFor(choice.take.sha)
  console.log(`Took ${short(choice.take)}: promoting version ${versionId} to 100 %.`)
  wrangler(
    'versions',
    'deploy',
    `${versionId}@100%`,
    '--yes',
    '--message',
    `Promotion of CI ${short(choice.take)}`,
  )
  console.log(`Production now serves ${short(choice.take)}.`)
}
