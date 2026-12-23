import { AllowanceUsedUp, GUIDE_MODEL, type GuideModel } from './guide'

// How to call Workers AI: in the Worker, the binding (`env.AI.run`); in the Set of Probe
// Questions, Cloudflare's REST API. Both take the model's name and its input.
export type RunModel = (model: string, input: object) => Promise<unknown>

// The Workers AI implementation of the GuideModel seam. Not tested by `npm test` (it
// would call the real model): the Set of Probe Questions (npm run probe:guide) checks
// it before each Release.
export function workersAiModel(run: RunModel): GuideModel {
  return {
    async complete(prompt, maxOutputTokens) {
      let result: unknown
      try {
        result = await run(GUIDE_MODEL, { messages: prompt, max_tokens: maxOutputTokens })
      } catch (error) {
        // Error 4006: "you have used up your daily free allocation of 10,000 neurons".
        if (error instanceof Error && /4006|daily free allocation/i.test(error.message)) {
          throw new AllowanceUsedUp()
        }
        throw error
      }
      const text = responseText(result)
      if (!text.trim()) logNoText(result, maxOutputTokens)
      return text
    },
  }
}

// Workers AI models answer either `{ response }` or, for the newer ones, in the
// OpenAI shape `{ choices: [{ message: { content }, finish_reason }] }`.
type ModelResult = {
  response?: unknown
  choices?: {
    message?: { content?: unknown; reasoning_content?: unknown; reasoning?: unknown }
    finish_reason?: unknown
  }[]
}

function responseText(result: unknown): string {
  const { response, choices } = (result ?? {}) as ModelResult
  if (typeof response === 'string') return response
  const message = choices?.[0]?.message
  if (typeof message?.content === 'string') return message.content
  // A message whose content is `null`: the model wrote no text. The Guide counts it as
  // an empty answer, not as a failure of the provider (#27).
  if (message) return ''
  throw new Error('Workers AI sent no text')
}

// An empty answer: the model spent all its output tokens on reasoning (finish_reason:
// length, seen in the probe of 2026-12-23, #27). The Worker's log (Cloudflare) keeps why
// it stopped and how long its reasoning was, never the text of the question or of the
// reasoning.
function logNoText(result: unknown, maxOutputTokens: number) {
  const choice = ((result ?? {}) as ModelResult).choices?.[0]
  const reasoning = choice?.message?.reasoning_content ?? choice?.message?.reasoning
  const reasoningLength = typeof reasoning === 'string' ? reasoning.length : 0
  console.error(
    `The model wrote no text (finish_reason: ${String(choice?.finish_reason)}, ` +
      `max_tokens: ${maxOutputTokens}, reasoning: ${reasoningLength} characters)`,
  )
}
