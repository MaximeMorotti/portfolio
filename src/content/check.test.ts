import { checkContent, parsePrivateTerms } from './check'
import { getContent, projectFiles } from '.'
import { checkProjectFiles } from './projects'

// The local list of forbidden terms (companies applied to…) is never committed.
// Vite reads it here, in the test only, so that it can never end up in the site bundle.
// If the file is absent (CI, fresh clone), only the generic patterns apply.
const localFiles = import.meta.glob<string>('/private-terms.local.txt', {
  query: '?raw',
  import: 'default',
  eager: true,
})
const localPrivateTerms = Object.values(localFiles).flatMap(parsePrivateTerms)

// Words drawn inside the project images (chart titles, labels) are shown to the
// Visiteur too: their text goes through the same check as the content files.
const svgFiles = import.meta.glob<string>('./projects/*/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
})
const svgTexts = Object.fromEntries(
  Object.entries(svgFiles).map(([path, svg]) => [
    path,
    [...svg.matchAll(/>([^<]+)</g)].map((match) => match[1].trim()).join(' '),
  ]),
)

describe('content check', () => {
  it('finds no problem in the real English and French content', () => {
    const problems = checkContent({ en: getContent('en'), fr: getContent('fr') }, localPrivateTerms)

    expect(problems).toEqual([])
  })

  it('finds no missing file or image description in the real project folders', () => {
    expect(checkProjectFiles(projectFiles)).toEqual([])
  })

  it('finds no Information privée in the text of the real project images', () => {
    // Same texts on both sides: an image may exist in one language only (one file per
    // language), which is not a missing translation.
    expect(checkContent({ en: svgTexts, fr: svgTexts }, localPrivateTerms)).toEqual([])
  })

  it('reports an entry present in only one language', () => {
    const problems = checkContent({
      en: { profile: { name: 'Ada', title: 'Engineer' } },
      fr: { profile: { name: 'Ada' } },
    })

    expect(problems).toEqual([
      { kind: 'missing-translation', language: 'fr', path: 'profile.title' },
    ])
  })

  it('treats an empty text as a missing entry', () => {
    const problems = checkContent({
      en: { profile: { title: '  ' } },
      fr: { profile: { title: 'Ingénieure' } },
    })

    expect(problems).toEqual([
      { kind: 'missing-translation', language: 'en', path: 'profile.title' },
    ])
  })

  it('matches list entries by their id, not by their position', () => {
    const problems = checkContent({
      en: {
        projects: [
          { id: 'alpha', title: 'Alpha' },
          { id: 'beta', title: 'Beta' },
        ],
      },
      fr: { projects: [{ id: 'beta', title: 'Bêta' }] },
    })

    expect(problems).toEqual([
      { kind: 'missing-translation', language: 'fr', path: 'projects[alpha].id' },
      { kind: 'missing-translation', language: 'fr', path: 'projects[alpha].title' },
    ])
  })

  it('reports a term of the local forbidden list, ignoring case and accents', () => {
    const problems = checkContent(
      {
        en: { about: 'I applied to ACME Corp last week.' },
        fr: { about: "J'ai postulé chez Acmé corp." },
      },
      ['Acme Corp'],
    )

    expect(problems).toEqual([
      { kind: 'forbidden-term', language: 'en', path: 'about', match: 'Acme Corp' },
      { kind: 'forbidden-term', language: 'fr', path: 'about', match: 'Acme Corp' },
    ])
  })

  it('finds a forbidden term written with French typography (’ and non-breaking space)', () => {
    const problems = checkContent(
      {
        en: { about: 'Nothing here' },
        fr: { about: 'Stage chez L’Acme Corp' },
      },
      ["L'Acme Corp"],
    )

    expect(problems).toEqual([
      { kind: 'forbidden-term', language: 'fr', path: 'about', match: "L'Acme Corp" },
    ])
  })

  it('matches a forbidden term as whole words only', () => {
    const problems = checkContent(
      {
        en: { about: 'I lived in Canada.' },
        fr: { about: "J'ai vécu au Canada." },
      },
      ['Ada'],
    )

    expect(problems).toEqual([])
  })

  it('reports two list entries sharing the same id', () => {
    const problems = checkContent({
      en: { projects: [{ id: 'alpha' }, { id: 'alpha' }] },
      fr: { projects: [{ id: 'alpha' }] },
    })

    expect(problems).toEqual([{ kind: 'duplicate-id', language: 'en', path: 'projects[alpha]' }])
  })

  describe('references between entries', () => {
    // A tiny content with one Compétence, Python; the same in both languages.
    const withReferences = (references: object) => {
      const content = { skills: [{ id: 'programming', skills: [{ id: 'python' }] }], ...references }
      return { en: content, fr: content }
    }

    it('finds nothing wrong when every reference exists', () => {
      const problems = checkContent(
        withReferences({
          projects: [{ id: 'alpha', skills: ['python'] }],
          experiences: [{ id: 'job', skills: ['python'], projectId: 'alpha' }],
          guidedLabs: [{ id: 'lab', skills: ['python'] }],
        }),
      )

      expect(problems).toEqual([])
    })

    it('reports a Compétence that does not exist, used by a project, an Expérience or a TP guidé', () => {
      const problems = checkContent(
        withReferences({
          projects: [{ id: 'alpha', skills: ['python', 'pyhton'] }],
          experiences: [{ id: 'job', skills: ['cobol'] }],
          guidedLabs: [{ id: 'lab', skills: ['docker'] }],
        }),
      )

      expect(problems).toEqual(
        ['en', 'fr'].flatMap((language) => [
          { kind: 'broken-reference', language, path: 'projects[alpha].skills', match: 'pyhton' },
          { kind: 'broken-reference', language, path: 'experiences[job].skills', match: 'cobol' },
          { kind: 'broken-reference', language, path: 'guidedLabs[lab].skills', match: 'docker' },
        ]),
      )
    })

    it('reports a Compétence listed twice by the same entry', () => {
      const problems = checkContent(
        withReferences({ projects: [{ id: 'alpha', skills: ['python', 'python'] }] }),
      )

      expect(problems).toEqual(
        ['en', 'fr'].map((language) => ({
          kind: 'duplicate-id',
          language,
          path: 'projects[alpha].skills[python]',
        })),
      )
    })

    it('reports an Expérience that points to a Fiche projet that does not exist', () => {
      const problems = checkContent(
        withReferences({
          projects: [{ id: 'alpha', skills: [] }],
          experiences: [{ id: 'job', projectId: 'beta' }],
        }),
      )

      expect(problems).toEqual(
        ['en', 'fr'].map((language) => ({
          kind: 'broken-reference',
          language,
          path: 'experiences[job].projectId',
          match: 'beta',
        })),
      )
    })
  })

  it.each([
    ['06 12 34 56 78'],
    ['06.12.34.56.78'],
    ['0612345678'],
    ['+33 6 12 34 56 78'],
    ['+44 20 7946 0958'],
    ['+33 (0)6 12 34 56 78'],
    ['+33 06 12 34 56 78'],
  ])('always reports a phone number (%s)', (phone) => {
    const problems = checkContent({
      en: { contact: `Call me: ${phone}` },
      fr: { contact: 'Pas de téléphone' },
    })

    expect(problems).toEqual([
      { kind: 'phone-number', language: 'en', path: 'contact', match: phone },
    ])
  })

  it('does not mistake dates or years for a phone number', () => {
    const problems = checkContent({
      en: { dates: '2025-08-01 → 2026-01-09, 2024–2027' },
      fr: { dates: '01/08/2025 – 09/01/2026' },
    })

    expect(problems).toEqual([])
  })

  it('always reports a mention of a cover letter', () => {
    const problems = checkContent({
      en: { note: 'See my Cover Letter.' },
      fr: { note: 'Voir ma lettre de motivation.' },
    })

    expect(problems).toEqual([
      { kind: 'cover-letter', language: 'en', path: 'note', match: 'Cover Letter' },
      { kind: 'cover-letter', language: 'fr', path: 'note', match: 'lettre de motivation' },
    ])
  })

  // The site joins the e-mail address in the browser only (see contact.ts): written
  // whole in a content file, it would be readable by robots scanning the page source.
  it('always reports an e-mail address written in full', () => {
    const email = { user: 'ada.example', domain: 'mail.example.com' }
    const problems = checkContent({
      en: { email, note: 'Write to ada.example@mail.example.com today' },
      fr: { email, note: 'Écrivez-moi' },
    })

    // The address split in two parts is fine.
    expect(problems).toEqual([
      {
        kind: 'email-address',
        language: 'en',
        path: 'note',
        match: 'ada.example@mail.example.com',
      },
    ])
  })

  it('does not mistake a version tag or an image name for an e-mail address', () => {
    const problems = checkContent({
      en: { note: 'Built with python@3.11 and node@20.x, logo@2x.png' },
      fr: { note: 'Fait avec python@3.11 et node@20.x, logo@2x.png' },
    })

    expect(problems).toEqual([])
  })
})

describe('local forbidden list file', () => {
  it('reads one term per line, skipping blank lines and # comments', () => {
    expect(
      parsePrivateTerms('# companies\nAcme Corp  # applied in May\n\n  Globex  \r\n# end\n'),
    ).toEqual(['Acme Corp', 'Globex'])
  })
})
