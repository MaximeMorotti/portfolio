import { maxQuestionLength } from '../src/content'
import worker from './index'

// The Worker's door: what the browser may send. The page sends every earlier exchange of
// the tab; past 50, the Worker keeps the most recent ones instead of refusing the question.
// No POSTHOG_KEY: nothing is sent to PostHog. The fake model gives the raw text `answer`.
const ctx = { waitUntil: () => {} }

const post = (body: object, answer = 'A short answer.') =>
  worker.fetch(
    new Request('https://example.test/api/guide', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    }),
    { AI: { run: async () => ({ response: answer }) } },
    ctx,
  )

const question = { question: 'Where is the repo of this project?', history: [], language: 'en' }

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

  // An empty answer is a failure (#27): the page shows its failure message instead of an
  // invisible bubble.
  it('answers 502, with no answer, when the model gives an empty text', async () => {
    const response = await post(question, '')

    expect(response.status).toBe(502)
    expect(await response.json()).not.toHaveProperty('kind')
  })

  it('answers 502 when the model gives only spaces and line breaks', async () => {
    const response = await post(question, '  \n\t\n ')

    expect(response.status).toBe(502)
  })

  // The panel shows the Action's note: the Guide did something.
  it('keeps an accepted Guide Action with no text as an answer', async () => {
    const response = await post(question, 'ACTION: openProject guess-arc')

    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({
      kind: 'answer',
      text: '',
      action: { type: 'openProject', projectId: 'guess-arc' },
    })
  })

  // Nothing to read and nothing done.
  it('answers 502 when the model gives only a refused Guide Action', async () => {
    const response = await post(question, 'ACTION: openProject moon-base')

    expect(response.status).toBe(502)
  })

  it('answers the next question after an empty answer', async () => {
    await post(question, '')

    const response = await post(question)

    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({ kind: 'answer', text: 'A short answer.' })
  })
})
