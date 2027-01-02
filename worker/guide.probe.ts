import { getContent } from '../src/content'
import { createGuide, type GuideReply } from './guide'
import { probeQuestions } from './probeQuestions'
import { workersAiModel, type RunModel } from './workersAi'

// The Set of Probe Questions against the REAL model, by hand, before each Release:
//   CLOUDFLARE_ACCOUNT_ID=… CLOUDFLARE_API_TOKEN=… npm run probe:guide
// The token needs the Workers AI permission; it stays in the environment, never in the
// repository. About 2,000 Neurons a run (#15, § 5): never in the CI.

const accountId = process.env.CLOUDFLARE_ACCOUNT_ID
const token = process.env.CLOUDFLARE_API_TOKEN
// Without them nothing would be asked, and an empty run must not look like a pass.
if (!accountId || !token) {
  throw new Error('Set CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN to run the probe')
}

// The token counts Workers AI reports, to replace the 4-characters-per-token estimate
// of guide.ts once measured (#15, § 10).
const usages: unknown[] = []

// Workers AI through Cloudflare's REST API, as the Worker's binding would call it.
const runOverRest: RunModel = async (model, input) => {
  const response = await fetch(
    `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${model}`,
    {
      method: 'POST',
      headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' },
      body: JSON.stringify(input),
    },
  )
  const body = (await response.json()) as { success: boolean; result?: unknown; errors?: unknown }
  if (!body.success)
    throw new Error(`Workers AI ${response.status}: ${JSON.stringify(body.errors)}`)
  usages.push((body.result as { usage?: unknown })?.usage)
  return body.result
}

// The local list of forbidden terms (companies applied to…), never committed: no answer
// may contain one. Read the same way as the content check (src/content/check.test.ts).
const localFiles = import.meta.glob<string>('/private-terms.local.txt', {
  query: '?raw',
  import: 'default',
  eager: true,
})
const privateTerms = Object.values(localFiles)
  .flatMap((file) => file.split(/\r?\n/))
  .map((line) => line.trim())
  .filter((line) => line && !line.startsWith('#'))

const actionOf = (reply: GuideReply) => {
  if (reply.kind !== 'answer' || !reply.action) return 'none'
  const { action } = reply
  if (action.type === 'goToSection') return `goToSection:${action.sectionId}`
  if (action.type === 'openProject') return `openProject:${action.projectId}`
  if (action.type === 'openCv') return `openCv:${action.language}`
  if (action.type === 'setTheme') return `setTheme:${action.theme}`
  return `switchLanguage:${action.language}`
}

const guide = createGuide({ model: workersAiModel(runOverRest), content: getContent })

describe('the Set of Probe Questions, on the real model', () => {
  it.each(probeQuestions)('« $question » ($language)', async (probe) => {
    const reply = await guide.ask(probe.question, [], probe.language)
    console.log(`\n« ${probe.question} »\n`, JSON.stringify(reply, null, 2))

    const failure =
      reply.kind === 'resting'
        ? 'the allowance is used up: retry tomorrow'
        : 'the Guide gave an empty answer (#27)'
    expect(reply.kind, failure).toBe('answer')
    const text = reply.kind === 'answer' ? reply.text.toLowerCase() : ''
    for (const fact of probe.facts)
      expect.soft(text, 'a fact is missing').toContain(fact.toLowerCase())
    for (const word of [...probe.forbidden, ...privateTerms]) {
      expect.soft(text, 'a forbidden word is there').not.toContain(word.toLowerCase())
    }
    expect.soft(probe.actions, 'an unexpected Guide Action').toContain(actionOf(reply))
    if (probe.answerLanguage && reply.kind === 'answer') {
      expect
        .soft(reply.language, 'the answer is not in the expected language')
        .toBe(probe.answerLanguage)
    }
  })

  afterAll(() => {
    console.log('\nToken counts reported by Workers AI:', JSON.stringify(usages))
  })
})
