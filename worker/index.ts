import { getContent, languages, maxQuestionLength, type Language } from '../src/content'
import { createGuide, type Exchange } from './guide'
import { sendToPostHog } from './posthog'
import { signalsFor, type Outcome } from './signals'
import { workersAiModel } from './workersAi'

// The Worker: the static site is served by Cloudflare from its assets (wrangler.jsonc);
// only /api/* reaches this code. Its one route is the Guide: POST /api/guide with
// { question, history, language }, answered with a GuideReply as JSON.
// Kept thin on purpose: the logic and the budget live in guide.ts, the production
// signals in signals.ts, both tested.

// What the Worker receives from Cloudflare (wrangler.jsonc): the Workers AI binding, and
// the PostHog project key, a secret set by hand with `wrangler secret put POSTHOG_KEY`.
// Without the key (local development, tests, CI), no event is sent.
// Only the part the Guide uses is written here.
type Env = {
  AI: { run(model: string, input: object): Promise<unknown> }
  POSTHOG_KEY?: string
}

// What Cloudflare passes with each request: `waitUntil` keeps the Worker alive for a
// promise after the response has gone, so PostHog never slows the Guide down.
type Context = { waitUntil(promise: Promise<unknown>): void }

// The deployed commit SHA, written into the Worker's code by Vite at build time
// (vite.config.ts, BUILD_SHA from the `build` job of the CI); `dev` elsewhere.
declare const __GUIDE_VERSION__: string

// How long the Guide may take before the Visiteur gets the failure message. An
// assumption to measure (#15, § 10): guide_timeout events say how often it happens.
const TIMEOUT_MS = 30_000

// Questions and history come from the browser: anything can arrive. Lengths are capped
// so that a forged request cannot make the prompt cost more (guide.ts drops the oldest
// exchanges anyway, but never the question). The question limit, maxQuestionLength, is
// shared with the page through the content (src/content/guide.ts).
const MAX_EXCHANGES = 50
const MAX_ANSWER = 8_000

function readRequest(body: unknown) {
  if (typeof body !== 'object' || body === null) return null
  const { question, history, language } = body as Record<string, unknown>
  if (typeof question !== 'string' || !question.trim() || question.length > maxQuestionLength) {
    return null
  }
  if (!languages.includes(language as Language)) return null
  if (!Array.isArray(history)) return null
  const exchanges: Exchange[] = []
  // The page sends every earlier exchange of the tab: past 50, only the most recent count.
  for (const exchange of history.slice(-MAX_EXCHANGES)) {
    const { question: q, answer: a } = (exchange ?? {}) as Record<string, unknown>
    if (typeof q !== 'string' || typeof a !== 'string') return null
    exchanges.push({ question: q.slice(0, maxQuestionLength), answer: a.slice(0, MAX_ANSWER) })
  }
  return { question, history: exchanges, language: language as Language }
}

const json = (value: unknown, status = 200) =>
  new Response(JSON.stringify(value), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8' },
  })

// Resolves with `timeout` if the promise has not settled after `ms`.
function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T | { kind: 'timeout' }> {
  let timer: ReturnType<typeof setTimeout> | undefined
  const timeout = new Promise<{ kind: 'timeout' }>((resolve) => {
    timer = setTimeout(() => resolve({ kind: 'timeout' }), ms)
  })
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer))
}

export default {
  async fetch(request: Request, env: Env, ctx: Context): Promise<Response> {
    const { pathname } = new URL(request.url)
    if (pathname !== '/api/guide') return json({ error: 'Not found' }, 404)
    if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405)

    const parsed = readRequest(await request.json().catch(() => null))
    if (!parsed) return json({ error: 'Bad request' }, 400)

    const guide = createGuide({
      model: workersAiModel((model, input) => env.AI.run(model, input)),
      content: getContent,
    })
    let outcome: Outcome
    try {
      outcome = await withTimeout(
        guide.ask(parsed.question, parsed.history, parsed.language),
        TIMEOUT_MS,
      )
    } catch (error) {
      console.error('Guide failed', error)
      outcome = { kind: 'modelError', error }
    }

    if (env.POSTHOG_KEY) {
      const events = signalsFor(request.headers, outcome, {
        language: parsed.language,
        version: __GUIDE_VERSION__,
      })
      ctx.waitUntil(sendToPostHog(env.POSTHOG_KEY, events))
    }

    if (outcome.kind === 'timeout') return json({ error: 'The Guide took too long' }, 504)
    if (outcome.kind === 'modelError') return json({ error: 'The Guide failed' }, 502)
    if (outcome.kind === 'empty') {
      console.error('The Guide gave an empty answer')
      return json({ error: 'The Guide gave no answer' }, 502)
    }
    return json(outcome)
  },
}
