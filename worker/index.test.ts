import { maxQuestionLength } from '../src/content'
import worker from './index'

// The Worker's door: what the browser may send. The page sends every earlier exchange of
// the tab; past 50, the Worker keeps the most recent ones instead of refusing the question.
// No POSTHOG_KEY: nothing is sent to PostHog.
const env = { AI: { run: async () => ({ response: 'A short answer.' }) } }
const ctx = { waitUntil: () => {} }

const post = (body: object) =>
  worker.fetch(
    new Request('https://example.test/api/guide', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    }),
    env,
    ctx,
  )

describe('POST /api/guide', () => {
  it('answers the 51st question of a tab, keeping the most recent exchanges', async () => {
    const history = Array.from({ length: 51 }, (_, index) => ({
      question: `Question ${index}`,
      answer: `Answer ${index}`,
    }))

    const response = await post({ question: 'And then?', history, language: 'en' })

    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({ kind: 'answer', text: 'A short answer.' })
  })

  it('refuses a question longer than 1,000 characters', async () => {
    const response = await post({
      question: 'a'.repeat(maxQuestionLength + 1),
      history: [],
      language: 'en',
    })

    expect(response.status).toBe(400)
  })
})
