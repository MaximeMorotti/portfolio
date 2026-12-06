import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'
import type { Content, Experience, Language, Project } from './content'

// `as const` keeps the exact values ('courseProject', not just any string);
// `satisfies Partial<Project>` checks the object has the shape of part of a Project.
// Small fake content: tests must not break each time Maxime edits his real texts.
// Two projects: Alpha has a public repository and an image, Beta has neither.
const alphaData = {
  id: 'alpha',
  order: 1,
  kind: 'courseProject',
  stack: ['Python', 'BERT'],
  repositoryUrl: 'https://example.com/alpha',
} as const satisfies Partial<Project>

const betaData = {
  id: 'beta',
  order: 2,
  kind: 'internship',
  stack: ['n8n'],
  images: [],
} as const satisfies Partial<Project>

// Three Expériences, listed out of order on purpose: the section sorts them newest
// first. Recent has exact days and a Fiche projet, Old only months, Undated no dates.
const oldData = {
  id: 'old',
  dates: { start: '2023-06', end: '2023-07' },
} as const satisfies Partial<Experience>

const recentData = {
  id: 'recent',
  dates: { start: '2025-08-01', end: '2026-01-09' },
  projectId: 'beta',
} as const satisfies Partial<Experience>

const undatedData = { id: 'undated' } as const satisfies Partial<Experience>

const testContent: Record<Language, Content> = {
  en: {
    meta: { title: 'Ada Example – portfolio', description: 'Test description' },
    profile: { name: 'Ada Example', title: 'Test Engineer' },
    experiences: [
      {
        ...undatedData,
        role: 'Undated role',
        period: 'Alongside studies',
        highlights: [],
      },
      {
        ...oldData,
        dates: { ...oldData.dates },
        role: 'Old role',
        company: 'Old Corp',
        highlights: ['Old highlight'],
      },
      {
        ...recentData,
        dates: { ...recentData.dates },
        role: 'Recent role',
        company: 'Recent Corp',
        place: 'Recent City',
        summary: 'Recent summary',
        highlights: ['Recent highlight 1', 'Recent highlight 2'],
      },
    ],
    projects: [
      {
        ...alphaData,
        stack: [...alphaData.stack],
        images: [{ src: '/alpha.svg', alt: 'Alpha chart' }],
        title: 'Alpha',
        summary: 'Alpha summary',
        context: 'Alpha context',
        role: 'Alpha role',
        result: 'Alpha result',
      },
      {
        ...betaData,
        stack: [...betaData.stack],
        images: [],
        title: 'Beta',
        summary: 'Beta summary',
        context: 'Beta context',
        role: 'Beta role',
        result: 'Beta result',
      },
    ],
    ui: {
      languageSwitch: { label: 'Test language', options: { en: 'EN', fr: 'FR' } },
      experiences: {
        heading: 'Test experience',
        month: 'test month',
        months: 'test months',
        projectLink: 'Test see the project',
      },
      projects: {
        heading: 'Test projects',
        kinds: {
          internship: 'Test internship',
          semesterProject: 'Test semester project',
          courseProject: 'Test course project',
        },
        context: 'Test context',
        role: 'Test role',
        stack: 'Test stack',
        result: 'Test result',
        repository: 'Test see the code',
        codeNotPublic: 'Test code not public',
        backHome: 'Test back home',
      },
    },
  },
  fr: {
    meta: { title: 'Ada Exemple – portfolio', description: 'Description de test' },
    profile: { name: 'Ada Exemple', title: 'Ingénieure de test' },
    experiences: [
      {
        ...undatedData,
        role: 'Rôle sans date',
        period: 'En parallèle des études',
        highlights: [],
      },
      {
        ...oldData,
        dates: { ...oldData.dates },
        role: 'Ancien rôle',
        company: 'Ancienne SA',
        highlights: ['Point ancien'],
      },
      {
        ...recentData,
        dates: { ...recentData.dates },
        role: 'Rôle récent',
        company: 'Récente SA',
        place: 'Ville récente',
        summary: 'Résumé récent',
        highlights: ['Point récent 1', 'Point récent 2'],
      },
    ],
    projects: [
      {
        ...alphaData,
        stack: [...alphaData.stack],
        images: [{ src: '/alpha.svg', alt: 'Graphique Alpha' }],
        title: 'Alpha FR',
        summary: 'Résumé Alpha',
        context: 'Contexte Alpha',
        role: 'Rôle Alpha',
        result: 'Résultat Alpha',
      },
      {
        ...betaData,
        stack: [...betaData.stack],
        images: [],
        title: 'Bêta',
        summary: 'Résumé Bêta',
        context: 'Contexte Bêta',
        role: 'Rôle Bêta',
        result: 'Résultat Bêta',
      },
    ],
    ui: {
      languageSwitch: { label: 'Langue de test', options: { en: 'EN', fr: 'FR' } },
      experiences: {
        heading: 'Expériences de test',
        month: 'mois de test',
        months: 'mois de test',
        projectLink: 'Voir le projet de test',
      },
      projects: {
        heading: 'Projets de test',
        kinds: {
          internship: 'Stage de test',
          semesterProject: 'Projet de semestre de test',
          courseProject: 'Projet de cours de test',
        },
        context: 'Contexte de test',
        role: 'Rôle de test',
        stack: 'Stack de test',
        result: 'Résultat de test',
        repository: 'Voir le code de test',
        codeNotPublic: 'Code de test non public',
        backHome: "Retour à l'accueil de test",
      },
    },
  },
}

const getTestContent = (language: Language) => testContent[language]

const pageDescription = () =>
  document.querySelector('meta[name="description"]')?.getAttribute('content')

// Opens the site at a given address, as a Visiteur following a link would.
const renderSite = (path = '/') => {
  window.history.pushState({}, '', path)
  return render(<App getContent={getTestContent} />)
}

describe('the site', () => {
  it('shows the name and title on the home page, in English by default', () => {
    renderSite()

    expect(screen.getByRole('heading', { level: 1, name: 'Ada Example' })).toBeInTheDocument()
    expect(screen.getByText('Test Engineer')).toBeInTheDocument()
  })

  it('switches the whole page to French with the FR/EN button', async () => {
    renderSite()

    await userEvent.click(screen.getByRole('button', { name: 'FR' }))

    expect(screen.getByRole('heading', { level: 1, name: 'Ada Exemple' })).toBeInTheDocument()
    expect(screen.getByText('Ingénieure de test')).toBeInTheDocument()
    expect(screen.queryByText('Test Engineer')).not.toBeInTheDocument()
    // Interface labels switch too, not only the content.
    expect(screen.getByRole('group', { name: 'Langue de test' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'FR' })).toHaveAttribute('aria-pressed', 'true')
  })

  it('remembers the chosen language at the next visit, and lets the Visiteur switch back', async () => {
    const firstVisit = renderSite()
    await userEvent.click(screen.getByRole('button', { name: 'FR' }))
    firstVisit.unmount()

    renderSite()
    expect(screen.getByRole('heading', { level: 1, name: 'Ada Exemple' })).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'EN' }))
    expect(screen.getByRole('heading', { level: 1, name: 'Ada Example' })).toBeInTheDocument()
  })

  it("makes the tab title, page description and document language follow the Langue d'affichage", async () => {
    renderSite()
    expect(document.documentElement).toHaveAttribute('lang', 'en')
    expect(document.title).toBe('Ada Example – portfolio')
    expect(pageDescription()).toBe('Test description')

    await userEvent.click(screen.getByRole('button', { name: 'FR' }))

    expect(document.documentElement).toHaveAttribute('lang', 'fr')
    expect(document.title).toBe('Ada Exemple – portfolio')
    expect(pageDescription()).toBe('Description de test')
  })

  it('keeps the language out of the URL', async () => {
    renderSite()
    const urlBefore = window.location.href

    await userEvent.click(screen.getByRole('button', { name: 'FR' }))

    expect(window.location.href).toBe(urlBefore)
  })
})

describe('Projets vitrine', () => {
  it('shows a card per project on the home page, in order, with its nature', () => {
    renderSite()

    const section = screen.getByRole('region', { name: 'Test projects' })
    const cards = within(section).getAllByRole('link')
    expect(cards).toHaveLength(2)
    expect(within(cards[0]).getByText('Alpha')).toBeInTheDocument()
    expect(within(cards[0]).getByText('Test course project')).toBeInTheDocument()
    expect(within(cards[1]).getByText('Beta')).toBeInTheDocument()
    expect(within(cards[1]).getByText('Test internship')).toBeInTheDocument()
  })

  it('opens the Fiche projet at its own URL from its card', async () => {
    renderSite()

    await userEvent.click(screen.getByRole('link', { name: /Alpha/ }))

    expect(window.location.pathname).toBe('/projects/alpha')
    expect(screen.getByRole('heading', { level: 1, name: 'Alpha' })).toBeInTheDocument()
  })

  it('shows context, role, stack, result, images and the repository link', () => {
    renderSite('/projects/alpha')

    expect(screen.getByRole('heading', { name: 'Test context' })).toBeInTheDocument()
    expect(screen.getByText('Alpha context')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Test role' })).toBeInTheDocument()
    expect(screen.getByText('Alpha role')).toBeInTheDocument()
    const stack = screen.getByRole('list', { name: 'Test stack' })
    expect(
      within(stack)
        .getAllByRole('listitem')
        .map((item) => item.textContent),
    ).toEqual(['Python', 'BERT'])
    expect(screen.getByRole('heading', { name: 'Test result' })).toBeInTheDocument()
    expect(screen.getByText('Alpha result')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Alpha chart' })).toHaveAttribute('src', '/alpha.svg')
    expect(screen.getByRole('link', { name: /Test see the code/ })).toHaveAttribute(
      'href',
      'https://example.com/alpha',
    )
    expect(screen.queryByText('Test code not public')).not.toBeInTheDocument()
  })

  it('says « code not public » when the project has no repository', () => {
    renderSite('/projects/beta')

    expect(screen.getByRole('heading', { level: 1, name: 'Beta' })).toBeInTheDocument()
    expect(screen.getByText('Test code not public')).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: /Test see the code/ })).not.toBeInTheDocument()
  })

  it("opens a shared Fiche projet link in the remembered Langue d'affichage", async () => {
    const firstVisit = renderSite()
    await userEvent.click(screen.getByRole('button', { name: 'FR' }))
    firstVisit.unmount()

    renderSite('/projects/alpha')

    expect(screen.getByRole('heading', { level: 1, name: 'Alpha FR' })).toBeInTheDocument()
    expect(screen.getByText('Contexte Alpha')).toBeInTheDocument()
    expect(screen.getByRole('img', { name: 'Graphique Alpha' })).toBeInTheDocument()
  })

  it('switches a Fiche projet to French without leaving it', async () => {
    renderSite('/projects/alpha')

    await userEvent.click(screen.getByRole('button', { name: 'FR' }))

    expect(window.location.pathname).toBe('/projects/alpha')
    expect(screen.getByRole('heading', { level: 1, name: 'Alpha FR' })).toBeInTheDocument()
  })

  it('brings the Visiteur back to the home page from a Fiche projet', async () => {
    renderSite('/projects/alpha')

    await userEvent.click(screen.getByRole('link', { name: 'Test back home' }))

    expect(window.location.pathname).toBe('/')
    expect(screen.getByRole('heading', { level: 1, name: 'Ada Example' })).toBeInTheDocument()
  })

  it('brings an unknown project id back to the home page', () => {
    renderSite('/projects/does-not-exist')

    expect(window.location.pathname).toBe('/')
    expect(screen.getByRole('heading', { level: 1, name: 'Ada Example' })).toBeInTheDocument()
  })
})

describe('Expériences', () => {
  const experienceCards = () =>
    within(screen.getByRole('region', { name: 'Test experience' })).getAllByRole('article')

  it('lists the Expériences newest first, the undated one last', () => {
    renderSite()

    expect(experienceCards().map((card) => within(card).getByRole('heading').textContent)).toEqual([
      'Recent role',
      'Old role',
      'Undated role',
    ])
  })

  it('shows role, company, place, exact dates and duration', () => {
    renderSite()
    const [recent, old, undated] = experienceCards()

    expect(within(recent).getByText(/Recent Corp/)).toBeInTheDocument()
    expect(within(recent).getByText(/Recent City/)).toBeInTheDocument()
    expect(within(recent).getByText('1 August 2025')).toHaveAttribute('datetime', '2025-08-01')
    expect(within(recent).getByText('9 January 2026')).toHaveAttribute('datetime', '2026-01-09')
    expect(within(recent).getByText(/5 test months/)).toBeInTheDocument()
    expect(within(recent).getByText('Recent summary')).toBeInTheDocument()
    expect(within(recent).getByText('Recent highlight 2')).toBeInTheDocument()

    // Only the months are known: no day shown, both months counted.
    expect(within(old).getByText('June 2023')).toHaveAttribute('datetime', '2023-06')
    expect(within(old).getByText('July 2023')).toBeInTheDocument()
    expect(within(old).getByText(/2 test months/)).toBeInTheDocument()

    expect(within(undated).getByText('Alongside studies')).toBeInTheDocument()
  })

  it('shows dates and duration in French', async () => {
    renderSite()

    await userEvent.click(screen.getByRole('button', { name: 'FR' }))

    const section = screen.getByRole('region', { name: 'Expériences de test' })
    expect(within(section).getByText('1 août 2025')).toBeInTheDocument()
    expect(within(section).getByText('9 janvier 2026')).toBeInTheDocument()
    expect(within(section).getByText(/5 mois de test/)).toBeInTheDocument()
    expect(within(section).getByRole('heading', { name: 'Rôle récent' })).toBeInTheDocument()
  })

  it('opens the Fiche projet of an Expérience that has one', async () => {
    renderSite()
    const [recent, old] = experienceCards()
    expect(within(old).queryByRole('link')).not.toBeInTheDocument()

    await userEvent.click(within(recent).getByRole('link', { name: /Test see the project/ }))

    expect(window.location.pathname).toBe('/projects/beta')
    expect(screen.getByRole('heading', { level: 1, name: 'Beta' })).toBeInTheDocument()
  })
})
