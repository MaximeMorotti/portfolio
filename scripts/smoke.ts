// Smoke test of a staging version, run by the `deploy` job of the CI right after
// the upload: node scripts/smoke.ts <preview URL> <expected SHA>
// A failure exits with code 1: the `deploy` job turns red and the Promotion skips
// this run. It never calls the Guide's API (it would spend Neurons).
const [baseUrl, expectedSha] = process.argv.slice(2)
if (!baseUrl || !expectedSha) {
  throw new Error('Usage: node scripts/smoke.ts <preview URL> <expected SHA>')
}

// Every value from outside (arguments, HTTP answers, errors) is printed through this:
// one line, so a crafted answer cannot forge fake lines in the CI log (spec #21).
const oneLine = (value: unknown): string => String(value).replace(/[\r\n]+/g, ' ')

// A new version can take a few seconds to answer on its preview URL.
const ATTEMPTS = 10
const DELAY_MS = 3000

async function fetchText(path: string): Promise<{ status: number; type: string; body: string }> {
  const response = await fetch(new URL(path, baseUrl))
  return {
    status: response.status,
    type: response.headers.get('content-type') ?? '',
    body: await response.text(),
  }
}

// Returns the list of problems; empty means the version is good.
async function problems(): Promise<string[]> {
  const found: string[] = []
  const home = await fetchText('/')
  if (home.status !== 200 || !home.type.includes('text/html')) {
    found.push(`/ answered ${home.status} ${home.type}, expected 200 text/html`)
  }
  // Deep link to a project page: single-page routing must serve the same index.html.
  const deepLink = await fetchText('/projects/ntico')
  if (deepLink.status !== 200 || deepLink.body !== home.body) {
    found.push(`/projects/ntico answered ${deepLink.status}, expected 200 and the home page HTML`)
  }
  const version = await fetchText('/version.json')
  let sha: unknown
  try {
    sha = (JSON.parse(version.body) as { sha?: unknown }).sha
  } catch {
    sha = undefined
  }
  if (sha !== expectedSha) {
    found.push(`/version.json gave ${String(sha)}, expected ${expectedSha}`)
  }
  return found
}

// `process.exitCode` instead of `process.exit()`: Node ends once the open connections close.
async function run(): Promise<boolean> {
  for (let attempt = 1; attempt <= ATTEMPTS; attempt++) {
    const found = await problems().catch((error: unknown) => [String(error)])
    if (found.length === 0) return true
    console.log(`Attempt ${attempt}/${ATTEMPTS}:\n  ${found.map(oneLine).join('\n  ')}`)
    if (attempt < ATTEMPTS) await new Promise((resolve) => setTimeout(resolve, DELAY_MS))
  }
  return false
}

if (await run()) {
  console.log(`Smoke test passed on ${oneLine(baseUrl)} (${oneLine(expectedSha)}).`)
} else {
  console.error('Smoke test failed: this version must not be promoted.')
  process.exitCode = 1
}
