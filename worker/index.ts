import { getContent, languages, maxQuestionLength, type Language } from '../src/content'
import { createGuide, type Exchange } from './guide'
import { workersAiModel } from './workersAi'

// The Worker: the static site is served by Cloudflare from its assets (wrangler.jsonc);
// only /api/* reaches this code. Its one route is the Guide: POST /api/guide with
// { question, history, language }, answered with a GuideReply as JSON.
// Kept thin on purpose: the logic and the budget live in guide.ts, which is tested.

// What the Worker receives from Cloudflare (wrangler.jsonc): the Workers AI binding.
// Only the part the Guide uses is written here.
type Env = {
  AI: { run(model: string, input: object): Promise<unknown> }
}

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

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const { pathname } = new URL(request.url)
    if (pathname !== '/api/guide') return json({ error: 'Not found' }, 404)
    if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405)

    const parsed = readRequest(await request.json().catch(() => null))
    if (!parsed) return json({ error: 'Bad request' }, 400)

    try {
      const guide = createGuide({
        model: workersAiModel((model, input) => env.AI.run(model, input)),
        content: getContent,
      })
      return json(await guide.ask(parsed.question, parsed.history, parsed.language))
    } catch (error) {
      console.error('Guide failed', error)
      return json({ error: 'The Guide failed' }, 502)
    }
  },
}
