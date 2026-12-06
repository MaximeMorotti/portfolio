import { getContent, languages } from '.'

describe('the real Expériences', () => {
  it('show the real NTICO dates, not the shortened ones of the CV', () => {
    for (const language of languages) {
      const ntico = getContent(language).experiences.find((experience) => experience.id === 'ntico')
      expect(ntico?.dates).toEqual({ start: '2025-08-01', end: '2026-01-09' })
    }
  })

  it('have well-written dates (both ends a day, or both a month, in order) or a period', () => {
    // A badly written date would crash the page while it is displayed.
    const day = /^\d{4}-\d{2}-\d{2}$/
    const month = /^\d{4}-\d{2}$/
    for (const language of languages) {
      for (const { id, dates, period } of getContent(language).experiences) {
        if (!dates) {
          expect(period?.trim(), id).toBeTruthy()
          continue
        }
        const samePrecision =
          (day.test(dates.start) && day.test(dates.end)) ||
          (month.test(dates.start) && month.test(dates.end))
        expect(samePrecision, id).toBe(true)
        expect(dates.start <= dates.end, id).toBe(true)
      }
    }
  })

  it('link only to Fiches projet that exist', () => {
    for (const language of languages) {
      const { experiences, projects } = getContent(language)
      const projectIds = projects.map((project) => project.id)
      for (const { projectId } of experiences) {
        if (projectId) expect(projectIds).toContain(projectId)
      }
    }
  })

  it('name the Référence once on the whole site, in the NTICO Expérience', () => {
    for (const language of languages) {
      const content = getContent(language)
      expect(JSON.stringify(content).match(/Santerne/g)).toHaveLength(1)
      const ntico = content.experiences.find((experience) => experience.id === 'ntico')
      expect(JSON.stringify(ntico)).toMatch(/Emmanuel Santerne/)
    }
  })
})
