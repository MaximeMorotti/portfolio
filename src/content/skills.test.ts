import { getContent, languages } from '.'

describe('the real Compétences', () => {
  it('follow the groups of the CV, data and AI first', () => {
    const groups = getContent('en').skills.map((group) => group.id)

    expect(groups).toEqual(['data', 'ai', 'programming', 'cloud', 'office'])
  })

  it('are proven by the Devops TP guidé for Docker and CI/CD', () => {
    for (const language of languages) {
      const devops = getContent(language).guidedLabs.find((lab) => lab.id === 'devops')
      expect(devops?.skills).toEqual(expect.arrayContaining(['docker', 'ci-cd']))
    }
  })
})
