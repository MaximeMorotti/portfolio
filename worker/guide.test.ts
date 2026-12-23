import { getContent, languages, type Language } from '../src/content'
import {
  AllowanceUsedUp,
  createGuide,
  type Exchange,
  type GuideModel,
  type GuidePrompt,
} from './guide'

// The number of the Design Document (#15, § 1 and § 2), written here from the issue,
// not from guide.ts: if the module's prices or budget drift, this test disagrees.
// Prices of `@cf/google/gemma-4-26b-a4b-it`, in Neurons per million tokens (§ 2, F5).
const INPUT_PRICE = 9_091
const OUTPUT_PRICE = 27_273
// One token is about 4 characters (§ 2, A3).
const CHARACTERS_PER_TOKEN = 4
const BUDGET = 200

const tokens = (prompt: GuidePrompt) =>
  Math.ceil(prompt.reduce((sum, message) => sum + message.content.length, 0) / CHARACTERS_PER_TOKEN)
const promptCost = (prompt: GuidePrompt) => (tokens(prompt) * INPUT_PRICE) / 1_000_000
const outputCost = (maxOutputTokens: number) => (maxOutputTokens * OUTPUT_PRICE) / 1_000_000

// A model that answers `reply` and records each call, as the real one would receive it.
function fakeModel(reply = 'A short answer.') {
  const calls: { prompt: GuidePrompt; maxOutputTokens: number }[] = []
  const model: GuideModel = {
    complete: async (prompt, maxOutputTokens) => {
      calls.push({ prompt, maxOutputTokens })
      return reply
    },
  }
  return { model, calls }
}

// A long conversation: each exchange is a question and a full answer of about 1,000
// tokens, the longest the Guide can write.
const conversation = (length: number): Exchange[] =>
  Array.from({ length }, (_, index) => ({
    question: `Earlier question number ${index}: what did he do before that?`,
    answer: `Earlier answer number ${index}. ${'He worked on a project. '.repeat(170)}`,
  }))

const lengths = [0, 1, 2, 5, 10, 20, 30, 40, 50]
const cases = languages.flatMap((language) => lengths.map((length) => [language, length] as const))

describe('the Guide keeps every question within 200 Neurons', () => {
  it.each(cases)('in %s, after %i exchanges', async (language: Language, length: number) => {
    const { model, calls } = fakeModel()
    const guide = createGuide({ model, content: getContent })

    await guide.ask('Has he used Docker?', conversation(length), language)

    expect(calls).toHaveLength(1)
    const [{ prompt, maxOutputTokens }] = calls
    expect(promptCost(prompt) + outputCost(maxOutputTokens)).toBeLessThanOrEqual(BUDGET)
  })

  // The model reasons before it writes, and its reasoning counts in the same limit: at
  // 1,000 tokens it sometimes ran out before writing a word (probe of 2026-12-23, #27).
  it.each(languages)('in %s, gives a first question 2,500 output tokens', async (language) => {
    const { model, calls } = fakeModel()
    const guide = createGuide({ model, content: getContent })

    await guide.ask('Has he used Docker?', [], language)

    expect(calls[0].maxOutputTokens).toBe(2_500)
  })

  it.each(cases)(
    'in %s, after %i exchanges, allows 400 to 2,500 output tokens and keeps the latest question',
    async (language: Language, length: number) => {
      const { model, calls } = fakeModel()
      const guide = createGuide({ model, content: getContent })

      await guide.ask('And what came after the last one?', conversation(length), language)

      const [{ prompt, maxOutputTokens }] = calls
      expect(maxOutputTokens).toBeGreaterThanOrEqual(400)
      expect(maxOutputTokens).toBeLessThanOrEqual(2_500)
      expect(prompt.at(-1)).toEqual({ role: 'user', content: 'And what came after the last one?' })
    },
  )
})

describe('the Guide reads the site', () => {
  // Sends one question and returns everything the model received, as one text.
  const promptText = async (language: Language) => {
    const { model, calls } = fakeModel()
    await createGuide({ model, content: getContent }).ask('Who is he?', [], language)
    return calls[0].prompt.map((message) => message.content).join('\n')
  }

  it.each([
    ['en', 'fr'],
    ['fr', 'en'],
  ] as const)('sends the content of %s only, never %s', async (language, other) => {
    const text = await promptText(language)

    expect(text).toContain(getContent(language).about[0])
    expect(text).not.toContain(getContent(other).about[0])
  })
})

describe('the Guide when the daily allowance is used up', () => {
  it('rests until tomorrow instead of failing', async () => {
    const model: GuideModel = {
      complete: async () => {
        throw new AllowanceUsedUp()
      },
    }
    const guide = createGuide({ model, content: getContent })

    await expect(guide.ask('Has he used Docker?', [], 'en')).resolves.toEqual({ kind: 'resting' })
  })

  it('lets any other failure of the model through', async () => {
    const model: GuideModel = {
      complete: async () => {
        throw new Error('Network down')
      },
    }
    const guide = createGuide({ model, content: getContent })

    await expect(guide.ask('Has he used Docker?', [], 'en')).rejects.toThrow('Network down')
  })
})

describe('Guide Actions', () => {
  const project = getContent('en').projects[0]

  // Asks one question of a model that answers `reply`.
  const replyTo = (reply: string) =>
    createGuide({ model: fakeModel(reply).model, content: getContent }).ask(
      'Show me something',
      [],
      'en',
    )

  it.each([
    [`ACTION: openProject ${project.id}`, { type: 'openProject', projectId: project.id }],
    ['ACTION: goToSection skills', { type: 'goToSection', sectionId: 'skills' }],
    ['ACTION: goToSection top', { type: 'goToSection', sectionId: 'top' }],
    ['ACTION: switchLanguage fr', { type: 'switchLanguage', language: 'fr' }],
    ['ACTION: openCv en', { type: 'openCv', language: 'en' }],
    ['ACTION: openCv fr', { type: 'openCv', language: 'fr' }],
  ])('keeps « %s », out of the text', async (line, action) => {
    const reply = await replyTo(`Here it is.\n${line}`)

    expect(reply).toEqual({ kind: 'answer', text: 'Here it is.', action })
  })

  it.each([
    ['ACTION: openProject rust-expert', { name: 'openProject', argument: 'rust-expert' }],
    ['ACTION: sendEmail recruiter', { name: 'sendEmail', argument: 'recruiter' }],
    ['ACTION: goToSection salary', { name: 'goToSection', argument: 'salary' }],
    ['ACTION: switchLanguage de', { name: 'switchLanguage', argument: 'de' }],
    ['ACTION: openCv de', { name: 'openCv', argument: 'de' }],
    ['ACTION: openCv', { name: 'openCv', argument: '' }],
  ])('refuses « %s », keeps the answer and names what it refused', async (line, refused) => {
    const reply = await replyTo(`He has used Docker.\n${line}`)

    expect(reply).toEqual({ kind: 'answer', text: 'He has used Docker.', refusedAction: refused })
  })

  // Nothing to read and nothing done (#27): one failure, an empty answer, never also a
  // refused Action, so that signalsFor sends guide_empty_answer and not guide_action_refused.
  it('counts a refused Action with no text once, as an empty answer', async () => {
    expect(await replyTo('ACTION: openProject rust-expert')).toEqual({ kind: 'empty' })
  })

  it('answers without an Action when the model asks for none', async () => {
    expect(await replyTo('He has used Docker.')).toEqual({
      kind: 'answer',
      text: 'He has used Docker.',
    })
  })
})
