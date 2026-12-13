// Promotion: chooses which run of the CI workflow on main goes to production.
// Pure function: it receives the runs and the SHA in production, it calls neither
// GitHub nor Cloudflare (promote.ts does, and stays thin).

// The result of a run's `deploy` job (staging upload + smoke test).
// `missing`: the run has no `deploy` job at all; `pending`: not finished yet.
export type DeployResult = 'success' | 'failure' | 'cancelled' | 'skipped' | 'pending' | 'missing'

export type PipelineRun = { number: number; sha: string; deploy: DeployResult }

export type Skipped = { run: PipelineRun; reason: string }

// A union told apart by its keys: `'take' in choice` tells TypeScript which case it is.
export type Choice =
  | { take: PipelineRun; skipped: Skipped[] }
  | { alreadyLive: PipelineRun; skipped: Skipped[] }
  | { none: true; skipped: Skipped[] }

// `Exclude<A, B>` is the union A without B: every result except success needs a reason.
const reasons: Record<Exclude<DeployResult, 'success'>, string> = {
  failure: 'deploy failed',
  skipped: 'no deploy: a check or the build failed',
  cancelled: 'deploy cancelled',
  pending: 'deploy not finished',
  missing: 'no deploy job in this run',
}

// `runs` newest first. `liveSha`: the SHA in production, undefined if unknown.
export function choosePromotion(runs: PipelineRun[], liveSha: string | undefined): Choice {
  const skipped: Skipped[] = []
  for (const run of runs) {
    if (run.deploy !== 'success') {
      skipped.push({ run, reason: reasons[run.deploy] })
      continue
    }
    return run.sha === liveSha ? { alreadyLive: run, skipped } : { take: run, skipped }
  }
  return { none: true, skipped }
}
