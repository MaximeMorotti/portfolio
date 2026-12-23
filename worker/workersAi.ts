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
      return responseText(result)
    },
  }
}

// Workers AI models answer either `{ response }` or, for the newer ones, in the
// OpenAI shape `{ choices: [{ message: { content } }] }`.
function responseText(result: unknown): string {
  const { response, choices } = (result ?? {}) as {
    response?: unknown
    choices?: { message?: { content?: unknown } }[]
  }
  if (typeof response === 'string') return response
  const message = choices?.[0]?.message
  if (typeof message?.content === 'string') return message.content
  // A message whose content is `null`: the model wrote no text. The Guide counts it as
  // an empty answer, not as a failure of the provider (#27).
  if (message) return ''
  throw new Error('Workers AI sent no text')
}
