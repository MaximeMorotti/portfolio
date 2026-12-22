import { getContent, languages, maxQuestionLength } from '.'

describe('the limit of a question to the Guide', () => {
  it('is the one its rules state, in each language', () => {
    for (const language of languages) {
      const firstRule = getContent(language).ui.guide.rules[0]
      // "1,000" in English, "1 000" in French: only the digits are compared.
      expect(firstRule.replaceAll(/\D/g, '')).toBe(String(maxQuestionLength))
    }
  })
})
