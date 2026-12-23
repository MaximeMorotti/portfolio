import { maxQuestionLength } from '../src/content'
import worker from './index'

// The Worker's door: what the browser may send. The page sends every earlier exchange of
// the tab; past 50, the Worker keeps the most recent ones instead of refusing the question.
// With no POSTHOG_KEY nothing is sent to PostHog. The fake model gives the raw text `answer`.
const post = (body: object, answer = 'A short answer.') => postAnswering(body, { response: answer })

// The same door, with the model's whole result (`{ choices: [...] }` for Gemma 4), and
// optionally a PostHog key: the events then go out through `fetch`, faked in the test.
async function postAnswering(body: object, result: unknown, env: { POSTHOG_KEY?: string } = {}) {
  const sending: Promise<unknown>[] = []
  const response = await worker.fetch(
    new Request('https://example.test/api/guide', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(body),
    }),
    { AI: { run: async () => result }, ...env },
    { waitUntil: (promise) => sending.push(promise) },
  )
  // What the Worker sends after the response has gone (PostHog) is awaited too.
  await Promise.all(sending)
  return response
}

// The names of the PostHog events the Worker sent, read from a fake `fetch`.
function capturePostHog() {
  const sent: string[] = []
  vi.stubGlobal('fetch', async (_url: string, init: RequestInit) => {
    const { batch } = JSON.parse(String(init.body)) as { batch: { event: string }[] }
    sent.push(...batch.map((signal) => signal.event))
    return new Response('{}')
  })
  return sent
}

afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

// What Gemma 4 sends when it wrote no text (#27, the Visit of 2026-12-23).
const noText = (finishReason: string) => ({
  choices: [{ message: { content: null }, finish_reason: finishReason }],
})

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

  // "Workers AI sent no text" was counted as a model error: one symptom under two names
  // (C3.f). It is an empty answer.
  it('counts a reply with no text from the model as an empty answer, not a model error', async () => {
    const sent = capturePostHog()

    const response = await postAnswering(question, noText('length'), { POSTHOG_KEY: 'test' })

    expect(response.status).toBe(502)
    expect(sent).toEqual(['guide_question', 'guide_empty_answer'])
  })

  // The cause of the empty answer is not known yet (#27): the log of the Worker says why
  // the model stopped, so that it can be read in the Cloudflare logs.
  it("writes the model's finish_reason in the log when it wrote no text", async () => {
    const log = vi.spyOn(console, 'error').mockImplementation(() => {})

    await postAnswering(question, noText('length'))

    const lines = log.mock.calls.map((call) => call.join(' '))
    expect(lines.some((line) => line.includes('finish_reason: length'))).toBe(true)
  })

  // A Visitor can ask for the dark or the light theme (#27, setTheme).
  it('answers with the Guide Action setTheme dark', async () => {
    const response = await post(question, 'Here is the dark theme.\nACTION: setTheme dark')

    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({
      kind: 'answer',
      text: 'Here is the dark theme.',
      action: { type: 'setTheme', theme: 'dark' },
    })
  })

  it('keeps setTheme light with no text as an answer, not an empty answer', async () => {
    const response = await post(question, 'ACTION: setTheme light')

    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({
      kind: 'answer',
      text: '',
      action: { type: 'setTheme', theme: 'light' },
    })
  })

  it('refuses a theme other than light or dark', async () => {
    const response = await post(question, 'Here it is.\nACTION: setTheme blue')

    expect(await response.json()).toEqual({
      kind: 'answer',
      text: 'Here it is.',
      refusedAction: { name: 'setTheme', argument: 'blue' },
    })
    expect((await post(question, 'ACTION: setTheme blue')).status).toBe(502)
  })

  // The Guide answers in the language of the question (#27): the page writes its note in
  // that language, not in the Langue d'affichage.
  it('says in which language the Guide answered, out of the text', async () => {
    const response = await post(
      question,
      'Voici le haut de la page.\nLANGUAGE: fr\nACTION: goToSection top',
    )

    expect(await response.json()).toEqual({
      kind: 'answer',
      text: 'Voici le haut de la page.',
      language: 'fr',
      action: { type: 'goToSection', sectionId: 'top' },
    })
  })

  it('answers 502 when the model gives only the language line', async () => {
    expect((await post(question, 'LANGUAGE: en')).status).toBe(502)
  })

  it('answers the next question after an empty answer', async () => {
    await post(question, '')

    const response = await post(question)

    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({ kind: 'answer', text: 'A short answer.' })
  })
})
