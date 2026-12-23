import { cleanup, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'
import type {
  Contact,
  Content,
  Experience,
  GuidedLab,
  Language,
  Project,
  SkillGroup,
} from './content'

// react-pdf draws a PDF with the browser's canvas, which the simulated browser of the
// tests does not have: the preview is replaced by a line naming the file it would show.
vi.mock('./sections/PdfViewer', () => ({
  PdfViewer: ({ url }: { url: string }) => <p>Test preview of {url}</p>,
}))

// `as const` keeps the exact values ('courseProject', not just any string);
// `satisfies Partial<Project>` checks the object has the shape of part of a Project.
// Small fake content: tests must not break each time Maxime edits his real texts.
// Two projects: Alpha has a public repository and an image, Beta has neither.
// Compétences: Python is proven by Alpha, Beta and a TP guidé; Docker by an Expérience
// and the TP guidé; RAG by Alpha only; VBA by nothing.
const alphaData = {
  id: 'alpha',
  order: 1,
  kind: 'courseProject',
  skills: ['python', 'rag'],
  stack: ['BERT'],
  repositoryUrl: 'https://example.com/alpha',
} as const satisfies Partial<Project>

const betaData = {
  id: 'beta',
  order: 2,
  kind: 'internship',
  skills: ['python'],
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
  skills: ['docker'],
} as const satisfies Partial<Experience>

const undatedData = { id: 'undated' } as const satisfies Partial<Experience>

const labData = {
  id: 'lab',
  repositoryUrl: 'https://example.com/lab',
  skills: ['python', 'docker'],
} as const satisfies Partial<GuidedLab>

// Groups listed in display order, as the content module gives them.
const skillGroups = (names: Record<string, string>): SkillGroup[] =>
  (
    [
      ['ai', ['rag']],
      ['programming', ['python', 'vba']],
      ['cloud', ['docker']],
    ] as const
  ).map(([group, skills]) => ({
    id: group,
    name: names[group],
    skills: skills.map((skill) => ({ id: skill, name: names[skill] })),
  }))

// The e-mail is split in two, as in the real content: the page must never hold it whole
// before the Visiteur reaches for it.
const testContact: Contact = {
  email: { user: 'ada', domain: 'example.com' },
  linkedinUrl: 'https://example.com/linkedin',
  githubUrl: 'https://example.com/github',
  cvs: {
    en: { url: '/cv-en.pdf', fileName: 'Ada_CV_EN.pdf' },
    fr: { url: '/cv-fr.pdf', fileName: 'Ada_CV_FR.pdf' },
  },
}

const testContent: Record<Language, Content> = {
  en: {
    meta: { title: 'Ada Example – portfolio', description: 'Test description' },
    profile: {
      name: 'Ada Example',
      title: 'Test Engineer',
      lookingFor: 'Test looking for an internship',
      photo: { src: '/ada.webp', alt: 'Test portrait' },
    },
    about: ['Test about first', 'Test about second'],
    highlights: [
      { id: 'toeic', value: '925', label: 'Test TOEIC' },
      {
        id: 'school',
        value: 'Test degree',
        detail: 'Test school link',
        href: 'https://example.com/school',
      },
    ],
    education: {
      degrees: [
        {
          id: 'master',
          title: 'Test master',
          school: 'Test school',
          place: 'Test town',
          period: '2022 – 2027',
          highlights: ['Test average', 'Test courses'],
        },
        {
          id: 'bac',
          title: 'Test baccalaureate',
          school: 'Test high school',
          period: '2022',
          highlights: [],
        },
      ],
      languages: [
        { id: 'french', name: 'Test French', level: 'Test native' },
        { id: 'english', name: 'Test English', level: 'Test B2' },
      ],
    },
    engagements: [
      {
        id: 'judo',
        role: 'Test assistant',
        organisation: 'Test club',
        period: 'Test since 2025',
        description: 'Test teaching',
      },
    ],
    interests: [
      { id: 'guitar', name: 'Test guitar', detail: 'Test 5 years' },
      { id: 'boxing', name: 'Test boxing' },
    ],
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
        skills: [...recentData.skills],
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
        skills: [...alphaData.skills],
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
        skills: [...betaData.skills],
        stack: [...betaData.stack],
        images: [],
        title: 'Beta',
        summary: 'Beta summary',
        context: 'Beta context',
        role: 'Beta role',
        result: 'Beta result',
      },
    ],
    skills: skillGroups({
      ai: 'Test AI',
      programming: 'Test programming',
      cloud: 'Test cloud',
      rag: 'RAG',
      python: 'Python',
      vba: 'VBA',
      docker: 'Docker',
    }),
    guidedLabs: [{ ...labData, skills: [...labData.skills], name: 'Test lab' }],
    contact: testContact,
    ui: {
      topBar: {
        title: 'Test portfolio',
        darkTheme: 'Test dark theme',
        menu: 'Test menu',
        sections: 'Test sections',
        skipToContent: 'Test skip to content',
      },
      home: { seeProjects: 'Test see my projects' },
      languageSwitch: { label: 'Test language', options: { en: 'EN', fr: 'FR' } },
      about: { heading: 'Test about' },
      education: { heading: 'Test education', languages: 'Test languages' },
      engagements: {
        heading: 'Test engagements and interests',
        navLabel: 'Test engagements nav',
        engagements: 'Test volunteering',
        interests: 'Test interests',
      },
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
        skills: 'Test skills used',
        stack: 'Test stack',
        result: 'Test result',
        repository: 'Test see the code',
        codeNotPublic: 'Test code not public',
        backHome: 'Test back home',
        skillCount: 'test skills',
        alsoProvenBy: 'Test also proven by',
        onlyHere: 'Test only here',
        previous: 'Test previous project',
        next: 'Test next project',
      },
      skills: {
        heading: 'Test skills',
        intro: 'Test skills intro',
        provenBy: 'Test proven by',
        noProof: 'Test no proof yet',
        experience: 'Test experience kind',
        guidedLab: 'Test guided lab',
      },
      contact: {
        heading: 'Test contact',
        email: 'Test e-mail',
        linkedin: 'Test LinkedIn',
        github: 'Test GitHub',
        cvHeading: 'Test CVs',
        cvs: { en: 'Test CV in English', fr: 'Test CV in French' },
        preview: 'Test preview',
        download: 'Test download',
        close: 'Test close',
        loading: 'Test loading',
        previewError: 'Test preview error',
        headerCv: 'Test CV',
        version: 'Test CV version',
        languageWarning: 'Test not the language of the site',
      },
      guide: {
        open: 'Test ask the Guide',
        title: 'Test Guide',
        intro: 'Test ask me about Ada',
        question: 'Test your question',
        send: 'Test send',
        close: 'Test close the Guide',
        waiting: 'Test the Guide is answering',
        error: 'Test the Guide could not answer',
        timeout: 'Test the Guide took too long',
        retry: 'Test try again',
        stillAnswering: 'Test the Guide is still answering',
        resting: 'Test quota reached, ask again tomorrow',
        restingContact: 'Test contact Ada for more',
        restingMeanwhile: 'Test meanwhile the site answers',
        rulesButton: 'Test rules of the Guide',
        rules: ['Test 1,000 characters at most', 'Test wait while the Guide acts'],
        notice: 'Test questions are not kept, errors are counted anonymously',
        didGoTo: 'Test took you to {place}',
        top: 'Test top of the page',
        didOpen: 'Test opened {project}',
        didOpenCv: 'Test opened the CV preview',
        didSetTheme: {
          light: 'Test switched to the light theme',
          dark: 'Test switched to the dark theme',
        },
        alreadyTheme: {
          light: 'Test already in the light theme',
          dark: 'Test already in the dark theme',
        },
        languageOffer: {
          question: 'Test show the site in English?',
          confirm: 'Test switch to English',
          keep: 'Test keep French',
        },
      },
    },
  },
  fr: {
    meta: { title: 'Ada Exemple – portfolio', description: 'Description de test' },
    profile: {
      name: 'Ada Exemple',
      title: 'Ingénieure de test',
      lookingFor: 'Recherche de stage de test',
      photo: { src: '/ada.webp', alt: 'Portrait de test' },
    },
    about: ['Premier À propos de test', 'Second À propos de test'],
    highlights: [
      { id: 'toeic', value: '925', label: 'TOEIC de test' },
      {
        id: 'school',
        value: 'Diplôme de test',
        detail: "Lien d'école de test",
        href: 'https://example.com/school',
      },
    ],
    education: {
      degrees: [
        {
          id: 'master',
          title: 'Master de test',
          school: 'École de test',
          place: 'Ville de test',
          period: '2022 – 2027',
          highlights: ['Moyenne de test', 'Cours de test'],
        },
        {
          id: 'bac',
          title: 'Bac de test',
          school: 'Lycée de test',
          period: '2022',
          highlights: [],
        },
      ],
      languages: [
        { id: 'french', name: 'Français de test', level: 'Natif de test' },
        { id: 'english', name: 'Anglais de test', level: 'B2 de test' },
      ],
    },
    engagements: [
      {
        id: 'judo',
        role: 'Assistant de test',
        organisation: 'Club de test',
        period: 'Depuis 2025 de test',
        description: 'Enseignement de test',
      },
    ],
    interests: [
      { id: 'guitar', name: 'Guitare de test', detail: '5 ans de test' },
      { id: 'boxing', name: 'Boxe de test' },
    ],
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
        skills: [...recentData.skills],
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
        skills: [...alphaData.skills],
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
        skills: [...betaData.skills],
        stack: [...betaData.stack],
        images: [],
        title: 'Bêta',
        summary: 'Résumé Bêta',
        context: 'Contexte Bêta',
        role: 'Rôle Bêta',
        result: 'Résultat Bêta',
      },
    ],
    skills: skillGroups({
      ai: 'IA de test',
      programming: 'Programmation de test',
      cloud: 'Cloud de test',
      rag: 'RAG',
      python: 'Python FR',
      vba: 'VBA',
      docker: 'Docker',
    }),
    guidedLabs: [{ ...labData, skills: [...labData.skills], name: 'TP de test' }],
    contact: testContact,
    ui: {
      topBar: {
        title: 'Portfolio de test',
        darkTheme: 'Thème sombre de test',
        menu: 'Menu de test',
        sections: 'Sections de test',
        skipToContent: 'Passer au contenu de test',
      },
      home: { seeProjects: 'Voir mes projets de test' },
      languageSwitch: { label: 'Langue de test', options: { en: 'EN', fr: 'FR' } },
      about: { heading: 'À propos de test' },
      education: { heading: 'Formation de test', languages: 'Langues de test' },
      engagements: {
        heading: 'Engagements et intérêts de test',
        navLabel: 'Engagements de test',
        engagements: 'Bénévolat de test',
        interests: 'Intérêts de test',
      },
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
        skills: 'Compétences utilisées de test',
        stack: 'Stack de test',
        result: 'Résultat de test',
        repository: 'Voir le code de test',
        codeNotPublic: 'Code de test non public',
        backHome: "Retour à l'accueil de test",
        skillCount: 'compétences de test',
        alsoProvenBy: 'Aussi prouvée par de test',
        onlyHere: 'Seulement ici de test',
        previous: 'Projet précédent de test',
        next: 'Projet suivant de test',
      },
      skills: {
        heading: 'Compétences de test',
        intro: 'Intro des compétences de test',
        provenBy: 'Prouvée par de test',
        noProof: 'Pas encore de preuve de test',
        experience: 'Expérience de test',
        guidedLab: 'TP guidé de test',
      },
      contact: {
        heading: 'Contact de test',
        email: 'E-mail de test',
        linkedin: 'LinkedIn de test',
        github: 'GitHub de test',
        cvHeading: 'CV de test',
        cvs: { en: 'CV de test en anglais', fr: 'CV de test en français' },
        preview: 'Aperçu de test',
        download: 'Téléchargement de test',
        close: 'Fermer de test',
        loading: 'Chargement de test',
        previewError: "Erreur d'aperçu de test",
        headerCv: 'CV court de test',
        version: 'Version du CV de test',
        languageWarning: 'Pas la langue du site de test',
      },
      guide: {
        open: 'Demander au Guide de test',
        title: 'Guide de test',
        intro: 'Posez-moi une question sur Ada de test',
        question: 'Votre question de test',
        send: 'Envoyer de test',
        close: 'Fermer le Guide de test',
        waiting: 'Le Guide de test répond',
        error: "Le Guide de test n'a pas pu répondre",
        timeout: 'Le Guide de test a mis trop de temps',
        retry: 'Réessayer de test',
        stillAnswering: 'Le Guide de test répond encore',
        resting: 'Quota de test atteint',
        restingContact: 'Contacter Ada de test',
        restingMeanwhile: 'En attendant de test',
        rulesButton: 'Règles du Guide de test',
        rules: ['1 000 caractères de test', 'Attendre de test'],
        notice: 'Questions de test non gardées, erreurs comptées anonymement',
        didGoTo: 'Amené à {place} de test',
        top: 'Haut de page de test',
        didOpen: 'Ouvert {project} de test',
        didOpenCv: "Ouvert l'aperçu du CV de test",
        didSetTheme: {
          light: 'Passé en thème clair de test',
          dark: 'Passé en thème sombre de test',
        },
        alreadyTheme: {
          light: 'Déjà en thème clair de test',
          dark: 'Déjà en thème sombre de test',
        },
        languageOffer: {
          question: 'Afficher le site en français de test ?',
          confirm: 'Passer en français de test',
          keep: "Garder l'anglais de test",
        },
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

// The theme the system asks for (the browser's light or dark setting), as
// `window.matchMedia('(prefers-color-scheme: dark)')` reports it.
const prefersDark = (dark: boolean) => {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: dark && query === '(prefers-color-scheme: dark)',
  }))
}

afterEach(() => {
  vi.unstubAllGlobals()
})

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

describe('the header and the profile sections', () => {
  it('shows the key facts under the header, a fact with an address being a link', () => {
    renderSite()

    expect(screen.getByText('925')).toBeInTheDocument()
    expect(screen.getByText('Test TOEIC')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /Test degree.*Test school link/ })).toHaveAttribute(
      'href',
      'https://example.com/school',
    )
  })

  it('lists the sections in the order Maxime chose, each leading to its section', () => {
    renderSite()

    const nav = screen.getByRole('navigation', { name: 'Test sections' })
    expect(
      within(nav)
        .getAllByRole('link')
        .map((link) => [link.textContent, link.getAttribute('href')]),
    ).toEqual([
      ['Test about', '#about'],
      ['Test experience', '#experience'],
      ['Test education', '#education'],
      ['Test skills', '#skills'],
      ['Test projects', '#projects'],
      ['Test engagements nav', '#engagements'],
    ])
  })

  it('switches to the dark theme and back', async () => {
    renderSite()
    const theme = screen.getByRole('button', { name: 'Test dark theme' })
    expect(theme).toHaveAttribute('aria-pressed', 'false')

    await userEvent.click(theme)
    expect(theme).toHaveAttribute('aria-pressed', 'true')

    await userEvent.click(theme)
    expect(theme).toHaveAttribute('aria-pressed', 'false')
  })

  it('follows the dark preference of the system on a first visit', () => {
    prefersDark(true)
    renderSite()

    expect(screen.getByRole('button', { name: 'Test dark theme' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  })

  it("remembers the Visiteur's theme for the next visit, over the system's", async () => {
    prefersDark(true)
    renderSite()
    await userEvent.click(screen.getByRole('button', { name: 'Test dark theme' }))
    cleanup()

    renderSite()

    expect(screen.getByRole('button', { name: 'Test dark theme' })).toHaveAttribute(
      'aria-pressed',
      'false',
    )
  })

  it('shows the photo and what Maxime is looking for at the top of the page', () => {
    renderSite()

    expect(screen.getByRole('img', { name: 'Test portrait' })).toHaveAttribute('src', '/ada.webp')
    expect(screen.getByText('Test looking for an internship')).toBeInTheDocument()
  })

  it('shows the About text', () => {
    renderSite()

    const section = screen.getByRole('region', { name: 'Test about' })
    expect(within(section).getByText('Test about first')).toBeInTheDocument()
    expect(within(section).getByText('Test about second')).toBeInTheDocument()
  })

  it('shows the degrees in the order of the content, with their details, and the languages', () => {
    renderSite()
    const section = screen.getByRole('region', { name: 'Test education' })

    const degrees = within(section).getAllByRole('article')
    expect(degrees.map((degree) => within(degree).getByRole('heading').textContent)).toEqual([
      'Test master',
      'Test baccalaureate',
    ])
    expect(within(degrees[0]).getByText(/Test school/)).toBeInTheDocument()
    expect(within(degrees[0]).getByText(/Test town/)).toBeInTheDocument()
    expect(within(degrees[0]).getByText('2022 – 2027')).toBeInTheDocument()
    expect(within(degrees[0]).getByText('Test average')).toBeInTheDocument()
    expect(within(degrees[0]).getByText('Test courses')).toBeInTheDocument()

    const spoken = within(section).getByRole('list', { name: 'Test languages' })
    expect(
      within(spoken)
        .getAllByRole('listitem')
        .map((item) => item.textContent),
    ).toEqual([
      expect.stringMatching(/Test French.*Test native/),
      expect.stringMatching(/Test English.*Test B2/),
    ])
  })

  it('keeps the Engagements apart from the interests', () => {
    renderSite()
    const section = screen.getByRole('region', { name: 'Test engagements and interests' })

    const engagements = within(section).getByRole('list', { name: 'Test volunteering' })
    expect(within(engagements).getByText('Test assistant')).toBeInTheDocument()
    expect(within(engagements).getByText(/Test club/)).toBeInTheDocument()
    expect(within(engagements).getByText(/Test since 2025/)).toBeInTheDocument()
    expect(within(engagements).getByText('Test teaching')).toBeInTheDocument()
    expect(within(engagements).queryByText(/Test guitar/)).not.toBeInTheDocument()

    const interests = within(section).getByRole('list', { name: 'Test interests' })
    expect(
      within(interests)
        .getAllByRole('listitem')
        .map((item) => item.textContent),
    ).toEqual([expect.stringMatching(/Test guitar.*Test 5 years/), 'Test boxing'])
  })

  it('shows every profile section in French too', async () => {
    renderSite()

    await userEvent.click(screen.getByRole('button', { name: 'FR' }))

    expect(screen.getByRole('img', { name: 'Portrait de test' })).toBeInTheDocument()
    expect(screen.getByText('Recherche de stage de test')).toBeInTheDocument()
    const about = screen.getByRole('region', { name: 'À propos de test' })
    expect(within(about).getByText('Premier À propos de test')).toBeInTheDocument()
    const education = screen.getByRole('region', { name: 'Formation de test' })
    expect(within(education).getByRole('heading', { name: 'Master de test' })).toBeInTheDocument()
    expect(within(education).getByText('Moyenne de test')).toBeInTheDocument()
    expect(within(education).getByRole('list', { name: 'Langues de test' }).textContent).toMatch(
      /Français de test.*Natif de test/,
    )
    const engagements = screen.getByRole('region', { name: 'Engagements et intérêts de test' })
    expect(
      within(engagements).getByRole('list', { name: 'Bénévolat de test' }).textContent,
    ).toMatch(/Assistant de test/)
    expect(within(engagements).getByRole('list', { name: 'Intérêts de test' }).textContent).toMatch(
      /Guitare de test.*5 ans de test/,
    )
    expect(screen.queryByText('Test about first')).not.toBeInTheDocument()
  })
})

describe('Projets vitrine', () => {
  it('shows a card per project on the home page, in order, with its nature', () => {
    renderSite()

    const section = screen.getByRole('region', { name: 'Test projects' })
    const cards = within(section).getAllByRole('link')
    expect(cards).toHaveLength(2)
    expect(within(cards[0]).getByRole('heading', { name: 'Alpha' })).toBeInTheDocument()
    expect(within(cards[0]).getByText('Test course project')).toBeInTheDocument()
    expect(within(cards[1]).getByRole('heading', { name: 'Beta' })).toBeInTheDocument()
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
    ).toEqual(['BERT'])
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

describe('Compétences', () => {
  const skillsSection = () => screen.getByRole('region', { name: 'Test skills' })
  // The texts of the proofs shown under a Compétence, once it is opened.
  const proofsOf = (skill: string) =>
    within(screen.getByRole('list', { name: skill }))
      .getAllByRole('listitem')
      .map((item) => item.textContent)

  it('lists the Compétences by group, in the order of the content, with no level', () => {
    renderSite()
    const section = skillsSection()

    expect(
      within(section)
        .getAllByRole('heading', { level: 3 })
        .map((heading) => heading.textContent),
    ).toEqual(['Test AI', 'Test programming', 'Test cloud'])
    expect(within(section).queryByRole('progressbar')).not.toBeInTheDocument()
    expect(within(section).queryByRole('meter')).not.toBeInTheDocument()
    expect(section.textContent).not.toMatch(/%/)
  })

  it('shows exactly the Projets vitrine, Expériences and TP guidés that prove a Compétence', async () => {
    renderSite()
    const python = within(skillsSection()).getByRole('button', { name: 'Python' })
    expect(python).toHaveAttribute('aria-expanded', 'false')

    await userEvent.click(python)

    expect(python).toHaveAttribute('aria-expanded', 'true')
    expect(proofsOf('Python')).toEqual([
      expect.stringContaining('Alpha'),
      expect.stringContaining('Beta'),
      expect.stringContaining('Test lab'),
    ])

    await userEvent.click(within(skillsSection()).getByRole('button', { name: 'Docker' }))

    expect(proofsOf('Docker')).toEqual([
      expect.stringMatching(/Recent role.*Recent Corp/),
      expect.stringContaining('Test lab'),
    ])
  })

  it('opens the Fiche projet of a Projet vitrine that proves a Compétence', async () => {
    renderSite()
    await userEvent.click(within(skillsSection()).getByRole('button', { name: 'Python' }))

    const list = screen.getByRole('list', { name: 'Python' })
    await userEvent.click(within(list).getByRole('link', { name: /Beta/ }))

    expect(window.location.pathname).toBe('/projects/beta')
    expect(screen.getByRole('heading', { level: 1, name: 'Beta' })).toBeInTheDocument()
  })

  it('gives a TP guidé no Fiche projet: just its name and a link to its repository', async () => {
    renderSite()
    await userEvent.click(within(skillsSection()).getByRole('button', { name: 'Docker' }))

    const list = screen.getByRole('list', { name: 'Docker' })
    const lab = within(list).getByRole('link', { name: /Test lab/ })
    expect(lab).toHaveAttribute('href', 'https://example.com/lab')
    expect(within(list).getByText(/Test guided lab/)).toBeInTheDocument()
  })

  it('keeps a Compétence with no proof in the list, without a link', () => {
    renderSite()
    const section = skillsSection()

    expect(within(section).getByText('VBA')).toBeInTheDocument()
    expect(within(section).queryByRole('button', { name: 'VBA' })).not.toBeInTheDocument()
    expect(within(section).queryByRole('link', { name: 'VBA' })).not.toBeInTheDocument()
  })

  it('shows the Compétences in French', async () => {
    renderSite()

    await userEvent.click(screen.getByRole('button', { name: 'FR' }))
    const section = screen.getByRole('region', { name: 'Compétences de test' })
    await userEvent.click(within(section).getByRole('button', { name: 'Python FR' }))

    expect(proofsOf('Python FR')).toEqual([
      expect.stringContaining('Alpha FR'),
      expect.stringContaining('Bêta'),
      expect.stringContaining('TP de test'),
    ])
  })

  it('shows the Compétences of a Fiche projet, leading to the other projects that use them', async () => {
    renderSite('/projects/alpha')
    const skills = screen.getByRole('list', { name: 'Test skills used' })

    // RAG is proven by Alpha alone: the Fiche says so.
    await userEvent.click(within(skills).getByRole('button', { name: 'RAG' }))
    expect(screen.getByText('Test only here')).toBeInTheDocument()

    await userEvent.click(within(skills).getByRole('button', { name: 'Python' }))

    // The other proofs of Python, without the project already open.
    expect(proofsOf('Python')).toEqual([
      expect.stringContaining('Beta'),
      expect.stringContaining('Test lab'),
    ])

    await userEvent.click(
      within(screen.getByRole('list', { name: 'Python' })).getByRole('link', { name: /Beta/ }),
    )

    expect(window.location.pathname).toBe('/projects/beta')
    expect(screen.getByRole('heading', { level: 1, name: 'Beta' })).toBeInTheDocument()
    // The new Fiche starts with its Compétences closed.
    expect(screen.getByRole('button', { name: 'Python' })).toHaveAttribute('aria-expanded', 'false')
  })
})

describe('the footer: contact and CVs', () => {
  const footer = () => screen.getByRole('contentinfo')

  it.each(['/', '/projects/alpha'])('is on every page (%s)', (path) => {
    renderSite(path)

    expect(within(footer()).getByRole('link', { name: 'Test LinkedIn' })).toHaveAttribute(
      'href',
      'https://example.com/linkedin',
    )
    expect(within(footer()).getByRole('link', { name: 'Test GitHub' })).toHaveAttribute(
      'href',
      'https://example.com/github',
    )
    expect(within(footer()).getByRole('link', { name: 'Test e-mail' })).toBeInTheDocument()
    expect(
      within(footer()).getByRole('button', { name: 'Test preview Test CV in English' }),
    ).toBeInTheDocument()
  })

  it('keeps the e-mail address out of the page until the Visiteur reaches for it', async () => {
    renderSite()

    // Robots read the page source without interacting: nothing to collect there.
    expect(document.body.innerHTML).not.toContain('ada@example.com')
    expect(document.querySelector('a[href^="mailto:"]')).toBeNull()

    const email = within(footer()).getByRole('link', { name: 'Test e-mail' })
    // jsdom cannot open a mail app: the click stops at the page, after the site handled it.
    document.addEventListener('click', (event) => event.preventDefault(), { once: true })
    await userEvent.click(email)

    expect(email).toHaveAttribute('href', 'mailto:ada@example.com')
    // Shown too, for a Visiteur who would rather copy it.
    expect(email).toHaveTextContent('ada@example.com')
  })

  it("offers both CVs to download whatever the Langue d'affichage", async () => {
    renderSite()
    await userEvent.click(screen.getByRole('button', { name: 'FR' }))

    const english = within(footer()).getByRole('link', {
      name: 'Téléchargement de test CV de test en anglais',
    })
    expect(english).toHaveAttribute('href', '/cv-en.pdf')
    expect(english).toHaveAttribute('download', 'Ada_CV_EN.pdf')
    const french = within(footer()).getByRole('link', {
      name: 'Téléchargement de test CV de test en français',
    })
    expect(french).toHaveAttribute('href', '/cv-fr.pdf')
    expect(french).toHaveAttribute('download', 'Ada_CV_FR.pdf')
  })

  it('previews a CV in a modal window, with its download, before closing it', async () => {
    renderSite()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    await userEvent.click(
      within(footer()).getByRole('button', { name: 'Test preview Test CV in French' }),
    )

    const dialog = screen.getByRole('dialog', { name: 'Test CV in French' })
    expect(await within(dialog).findByText('Test preview of /cv-fr.pdf')).toBeInTheDocument()
    expect(within(dialog).getByRole('link', { name: /Test download/ })).toHaveAttribute(
      'href',
      '/cv-fr.pdf',
    )

    await userEvent.click(within(dialog).getByRole('button', { name: 'Test close' }))

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  // getByRole fails if the button is there twice: the side column has none (the
  // footer already offers both CVs).
  const cvButton = (name: string) => screen.getByRole('button', { name })

  it("opens the CV of the Langue d'affichage from the header", async () => {
    renderSite()
    await userEvent.click(cvButton('Test CV'))
    expect(screen.getByRole('dialog', { name: 'Test CV in English' })).toBeInTheDocument()
    await userEvent.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'FR' }))
    await userEvent.click(cvButton('CV court de test'))
    expect(screen.getByRole('dialog', { name: 'CV de test en français' })).toBeInTheDocument()
  })

  it('lets the Visiteur pick the other version of the CV, with a warning', async () => {
    renderSite()
    await userEvent.click(cvButton('Test CV'))
    const dialog = screen.getByRole('dialog')
    const versions = within(dialog).getByRole('group', { name: 'Test CV version' })
    expect(within(versions).getByRole('button', { name: 'Test CV in English' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(within(dialog).queryByText('Test not the language of the site')).not.toBeInTheDocument()

    await userEvent.click(within(versions).getByRole('button', { name: 'Test CV in French' }))

    // Still possible: the French CV is shown and downloaded, with a warning.
    expect(dialog).toHaveAccessibleName('Test CV in French')
    expect(await within(dialog).findByText('Test preview of /cv-fr.pdf')).toBeInTheDocument()
    expect(within(dialog).getByRole('link', { name: /Test download/ })).toHaveAttribute(
      'href',
      '/cv-fr.pdf',
    )
    expect(within(dialog).getByText('Test not the language of the site')).toBeInTheDocument()

    await userEvent.click(within(versions).getByRole('button', { name: 'Test CV in English' }))

    expect(within(dialog).queryByText('Test not the language of the site')).not.toBeInTheDocument()
  })

  it('warns when the footer opens the CV that is not in the language of the site', async () => {
    renderSite()
    await userEvent.click(screen.getByRole('button', { name: 'FR' }))

    await userEvent.click(
      within(footer()).getByRole('button', { name: 'Aperçu de test CV de test en anglais' }),
    )

    const dialog = screen.getByRole('dialog', { name: 'CV de test en anglais' })
    expect(within(dialog).getByText('Pas la langue du site de test')).toBeInTheDocument()
  })
})

describe('keyboard and screen readers', () => {
  // The first Tab of a page reaches a link that jumps over the top bar to the content,
  // so a keyboard user does not go through the bar on every page.
  it.each(['/', '/projects/alpha'])(
    'lets a keyboard user skip to the content first, on %s',
    async (path) => {
      renderSite(path)

      await userEvent.tab()

      const skip = screen.getByRole('link', { name: 'Test skip to content' })
      expect(skip).toHaveFocus()
      const urlBefore = window.location.href

      await userEvent.keyboard('{Enter}')

      expect(screen.getByRole('main')).toHaveFocus()
      // The address (and so the Back button) stays as it was.
      expect(window.location.href).toBe(urlBefore)
    },
  )

  it('skips to the content in French too', async () => {
    renderSite()
    await userEvent.click(screen.getByRole('button', { name: 'FR' }))

    expect(screen.getByRole('link', { name: 'Passer au contenu de test' })).toBeInTheDocument()
  })

  // A screen reader announces each control by its name: an unnamed one is a mystery.
  it.each(['/', '/projects/alpha', '/projects/beta'])(
    'names every button, link and image on %s',
    (path) => {
      renderSite(path)

      const controls = [
        ...screen.getAllByRole('button'),
        ...screen.getAllByRole('link'),
        ...screen.queryAllByRole('img'),
      ]
      expect(controls.length).toBeGreaterThan(0)
      for (const control of controls) expect(control).toHaveAccessibleName()
    },
  )
})

describe('the Guide', () => {
  // A reply of the list that is an HTTP error: 504 when the Guide took too long, 502
  // when it failed otherwise.
  const workerFails = (status: number) => ({ workerFailsWith: status })

  // The Worker's answers, without a Worker: `fetch` is replaced for the test. Each call
  // returns the next reply of the list; `calls` keeps what the page sent.
  const guideReplies = (...replies: unknown[]) => {
    const calls: { url: string; body: unknown; headers: Headers }[] = []
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init?: RequestInit) => {
        calls.push({
          url,
          body: JSON.parse(String(init?.body)),
          headers: new Headers(init?.headers),
        })
        const reply = replies.shift()
        if (reply && typeof reply === 'object' && 'workerFailsWith' in reply) {
          return { ok: false, status: reply.workerFailsWith, json: async () => ({}) }
        }
        return { ok: true, json: async () => reply }
      }),
    )
    return calls
  }

  const openGuide = async () => {
    await userEvent.click(screen.getByRole('button', { name: 'Test ask the Guide' }))
    return screen.getByRole('dialog', { name: 'Test Guide' })
  }

  // Types a question in the open panel and sends it with Enter, as a keyboard user would.
  const ask = async (panel: HTMLElement, question: string) => {
    await userEvent.type(
      within(panel).getByRole('textbox', { name: 'Test your question' }),
      question,
    )
    await userEvent.keyboard('{Enter}')
  }

  it.each(['/', '/projects/alpha'])(
    'opens from a floating button on %s, takes the keyboard, and closes with Escape',
    async (path) => {
      renderSite(path)

      const panel = await openGuide()

      expect(within(panel).getByRole('textbox', { name: 'Test your question' })).toHaveFocus()
      for (const control of within(panel).getAllByRole('button')) {
        expect(control).toHaveAccessibleName()
      }

      await userEvent.keyboard('{Escape}')

      expect(screen.queryByRole('dialog', { name: 'Test Guide' })).not.toBeInTheDocument()
      // Focus goes back to the button that opened it, so the keyboard user is not lost.
      expect(screen.getByRole('button', { name: 'Test ask the Guide' })).toHaveFocus()
    },
  )

  it('shows that it is answering, then the answer, in the panel', async () => {
    // A Worker that answers only when the test says so.
    let answer: (reply: unknown) => void = () => {}
    vi.stubGlobal(
      'fetch',
      vi.fn(
        () =>
          new Promise((resolve) => {
            answer = (reply) => resolve({ ok: true, json: async () => reply })
          }),
      ),
    )
    renderSite()
    const panel = await openGuide()

    await ask(panel, 'Has Ada used Docker?')

    expect(within(panel).getByText('Has Ada used Docker?')).toBeInTheDocument()
    expect(within(panel).getByText('Test the Guide is answering')).toBeInTheDocument()
    // The Visiteur cannot send the question twice.
    expect(within(panel).getByRole('button', { name: 'Test send' })).toBeDisabled()

    answer({ kind: 'answer', text: 'Yes, at Recent Corp.' })

    expect(await within(panel).findByText('Yes, at Recent Corp.')).toBeInTheDocument()
    expect(within(panel).queryByText('Test the Guide is answering')).not.toBeInTheDocument()
  })

  it('sends the question in the language of the site, with the earlier exchanges of the tab', async () => {
    const calls = guideReplies(
      { kind: 'answer', text: 'At Recent Corp.' },
      { kind: 'answer', text: 'At Old Corp.' },
    )
    renderSite()
    await userEvent.click(screen.getByRole('button', { name: 'FR' }))
    await userEvent.click(screen.getByRole('button', { name: 'Demander au Guide de test' }))
    const panel = screen.getByRole('dialog', { name: 'Guide de test' })
    const field = within(panel).getByRole('textbox', { name: 'Votre question de test' })

    await userEvent.type(field, 'Where did she work?{Enter}')
    await within(panel).findByText('At Recent Corp.')
    await userEvent.type(field, 'And before that?{Enter}')
    await within(panel).findByText('At Old Corp.')

    expect(calls.map((call) => call.url)).toEqual(['/api/guide', '/api/guide'])
    expect(calls[1].body).toEqual({
      question: 'And before that?',
      history: [{ question: 'Where did she work?', answer: 'At Recent Corp.' }],
      language: 'fr',
    })
  })

  it('opens the project page it talks about, says so, stays open, and Back undoes it', async () => {
    guideReplies({
      kind: 'answer',
      text: 'Alpha uses RAG.',
      action: { type: 'openProject', projectId: 'alpha' },
    })
    renderSite()
    const panel = await openGuide()

    await ask(panel, 'Is there a project with RAG?')

    expect(await screen.findByRole('heading', { level: 1, name: 'Alpha' })).toBeInTheDocument()
    expect(window.location.pathname).toBe('/projects/alpha')
    const stillOpen = screen.getByRole('dialog', { name: 'Test Guide' })
    expect(within(stillOpen).getByText('Alpha uses RAG.')).toBeInTheDocument()
    expect(within(stillOpen).getByText('Test opened Alpha')).toBeInTheDocument()

    window.history.back()

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Ada Example' }),
    ).toBeInTheDocument()
  })

  it.each(['/', '/projects/alpha'])(
    'brings the section that answers into view from %s, and announces it',
    async (path) => {
      // Records which element the page scrolls to.
      const scrolled: Element[] = []
      vi.spyOn(Element.prototype, 'scrollIntoView').mockImplementation(function (this: Element) {
        scrolled.push(this)
      })
      guideReplies({
        kind: 'answer',
        text: 'Ada knows Python.',
        action: { type: 'goToSection', sectionId: 'skills' },
      })
      renderSite(path)
      const panel = await openGuide()

      await ask(panel, 'Does she know Python?')

      // The announcement is in the panel's log, which screen readers read as it arrives.
      const log = within(panel).getByRole('log')
      expect(await within(log).findByText('Test took you to Test skills')).toBeInTheDocument()
      expect(window.location.pathname + window.location.hash).toBe('/#skills')
      // The router changes the page in a transition, after the announcement: wait for it.
      await waitFor(() => expect(scrolled.map((element) => element.id)).toContain('skills'))
      expect(screen.getByRole('dialog', { name: 'Test Guide' })).toBeInTheDocument()
      vi.restoreAllMocks()
    },
  )

  describe('offered to switch the language', () => {
    // A French question on the English site: the Guide answers in French and offers
    // French, in French.
    const offerFrench = async () => {
      guideReplies({
        kind: 'answer',
        text: 'Oui, Ada connaît Docker.',
        action: { type: 'switchLanguage', language: 'fr' },
      })
      renderSite()
      const panel = await openGuide()
      await ask(panel, 'Ada connaît-elle Docker ?')
      await within(panel).findByText('Oui, Ada connaît Docker.')
      return panel
    }

    it('asks first, and switches the whole site once the Visiteur confirms', async () => {
      const panel = await offerFrench()

      expect(within(panel).getByText('Afficher le site en français de test ?')).toBeInTheDocument()
      // Nothing changes before the Visiteur answers.
      expect(screen.getByRole('heading', { level: 1, name: 'Ada Example' })).toBeInTheDocument()

      await userEvent.click(
        within(panel).getByRole('button', { name: 'Passer en français de test' }),
      )

      expect(screen.getByRole('heading', { level: 1, name: 'Ada Exemple' })).toBeInTheDocument()
      expect(screen.getByRole('dialog', { name: 'Guide de test' })).toBeInTheDocument()
      expect(screen.queryByText('Afficher le site en français de test ?')).not.toBeInTheDocument()
    })

    it('keeps the site as it is when the Visiteur refuses, and the chat goes on', async () => {
      const panel = await offerFrench()

      await userEvent.click(within(panel).getByRole('button', { name: "Garder l'anglais de test" }))

      expect(screen.getByRole('heading', { level: 1, name: 'Ada Example' })).toBeInTheDocument()
      expect(
        within(panel).queryByText('Afficher le site en français de test ?'),
      ).not.toBeInTheDocument()
      expect(within(panel).getByRole('textbox', { name: 'Test your question' })).toHaveFocus()
    })
  })

  it('says the quota is reached, points to the contact, then to the sections', async () => {
    guideReplies({ kind: 'resting' })
    renderSite('/projects/alpha')
    const panel = await openGuide()

    await ask(panel, 'Has Ada used Docker?')

    expect(
      await within(panel).findByText('Test quota reached, ask again tomorrow'),
    ).toBeInTheDocument()
    expect(within(panel).getByText('Test meanwhile the site answers')).toBeInTheDocument()
    const links = within(panel).getAllByRole('link')
    expect(links.map((link) => link.textContent)).toEqual([
      'Test contact Ada for more',
      'Test experience',
      'Test projects',
      'Test skills',
    ])
    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '#contact',
      '/#experience',
      '/#projects',
      '/#skills',
    ])
  })

  it('shows the rules of the Guide on hover, and keeps them open on click', async () => {
    renderSite('/')
    const panel = await openGuide()
    const rulesButton = within(panel).getByRole('button', { name: 'Test rules of the Guide' })
    expect(within(panel).queryByText('Test 1,000 characters at most')).not.toBeInTheDocument()

    await userEvent.hover(rulesButton)
    expect(within(panel).getByText('Test 1,000 characters at most')).toBeInTheDocument()
    await userEvent.unhover(rulesButton)
    expect(within(panel).queryByText('Test 1,000 characters at most')).not.toBeInTheDocument()

    await userEvent.click(rulesButton)
    await userEvent.unhover(rulesButton)
    expect(rulesButton).toHaveAttribute('aria-expanded', 'true')
    expect(within(panel).getByText('Test wait while the Guide acts')).toBeInTheDocument()

    await userEvent.click(rulesButton)
    await userEvent.unhover(rulesButton)
    expect(within(panel).queryByText('Test wait while the Guide acts')).not.toBeInTheDocument()
  })

  // The Visit (#17): a random id drawn in the tab, kept until it closes, which says
  // nothing about the Visiteur. The Worker counts the Guide's errors by Visit.
  it('sends every question of the tab with the same Visit id, shaped like a UUID', async () => {
    const calls = guideReplies(
      { kind: 'answer', text: 'At Recent Corp.' },
      { kind: 'answer', text: 'At Old Corp.' },
    )
    renderSite()
    const panel = await openGuide()

    await ask(panel, 'Where did she work?')
    await within(panel).findByText('At Recent Corp.')
    await ask(panel, 'And before that?')
    await within(panel).findByText('At Old Corp.')

    const visits = calls.map((call) => call.headers.get('X-Guide-Visit'))
    expect(visits[0]).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/)
    expect(visits[1]).toBe(visits[0])
  })

  // Set by hand on Maxime's browsers, so that his own questions can be left out.
  it.each([
    ['sends', '1', '1'],
    ['does not send', null, null],
  ])('%s X-Guide-Owner when the owner flag is %s', async (_, flag, expected) => {
    if (flag) localStorage.setItem('guideOwner', flag)
    const calls = guideReplies({ kind: 'answer', text: 'At Recent Corp.' })
    renderSite()
    const panel = await openGuide()

    await ask(panel, 'Where did she work?')
    await within(panel).findByText('At Recent Corp.')

    expect(calls[0].headers.get('X-Guide-Owner')).toBe(expected)
  })

  it('says under the field that questions are not kept, in the language of the site', async () => {
    renderSite()
    const panel = await openGuide()

    expect(
      within(panel).getByText('Test questions are not kept, errors are counted anonymously'),
    ).toBeInTheDocument()

    await userEvent.click(screen.getByRole('button', { name: 'FR' }))

    expect(
      screen.getByText('Questions de test non gardées, erreurs comptées anonymement'),
    ).toBeInTheDocument()
  })

  it('takes questions of 1,000 characters at most, as the Worker does', async () => {
    renderSite('/')
    const panel = await openGuide()

    expect(within(panel).getByRole('textbox', { name: 'Test your question' })).toHaveAttribute(
      'maxlength',
      '1000',
    )
  })

  it.each([
    ['the network is down', () => Promise.reject(new TypeError('Failed to fetch'))],
    ['the Worker fails', () => Promise.resolve({ ok: false, status: 502, json: async () => ({}) })],
  ])('says it could not answer when %s, and the rest of the site still works', async (_, fail) => {
    vi.stubGlobal('fetch', vi.fn(fail))
    renderSite()
    const panel = await openGuide()

    await ask(panel, 'Has Ada used Docker?')

    expect(await within(panel).findByText('Test the Guide could not answer')).toBeInTheDocument()
    // "Too long" is only for a timeout, and only a timeout offers to try again.
    expect(within(panel).queryByText('Test the Guide took too long')).not.toBeInTheDocument()
    expect(within(panel).queryByRole('button', { name: 'Test try again' })).not.toBeInTheDocument()
    await userEvent.click(screen.getByRole('link', { name: /Alpha/ }))
    expect(screen.getByRole('heading', { level: 1, name: 'Alpha' })).toBeInTheDocument()
  })

  describe('when it took too long', () => {
    it('says so, and Try again sends the same question with the same conversation', async () => {
      const calls = guideReplies({ kind: 'answer', text: 'At Recent Corp.' }, workerFails(504), {
        kind: 'answer',
        text: 'At Old Corp.',
      })
      renderSite()
      const panel = await openGuide()
      await ask(panel, 'Where did she work?')
      await within(panel).findByText('At Recent Corp.')

      await ask(panel, 'And before that?')

      expect(await within(panel).findByText('Test the Guide took too long')).toBeInTheDocument()
      expect(within(panel).queryByText('Test the Guide could not answer')).not.toBeInTheDocument()
      const retry = within(panel).getByRole('button', { name: 'Test try again' })

      await userEvent.click(retry)

      expect(await within(panel).findByText('At Old Corp.')).toBeInTheDocument()
      expect(calls).toHaveLength(3)
      expect(calls[2].body).toEqual(calls[1].body)
      expect(calls[2].body).toEqual({
        question: 'And before that?',
        history: [{ question: 'Where did she work?', answer: 'At Recent Corp.' }],
        language: 'en',
      })
      // The question was not typed again, and the button is gone: no double sending.
      expect(within(panel).getAllByText('And before that?')).toHaveLength(1)
      expect(within(panel).queryByText('Test the Guide took too long')).not.toBeInTheDocument()
      expect(
        within(panel).queryByRole('button', { name: 'Test try again' }),
      ).not.toBeInTheDocument()
    })

    it('can be tried again with the keyboard, and keeps out of the next questions', async () => {
      const calls = guideReplies(
        workerFails(504),
        { kind: 'answer', text: 'Yes.' },
        { kind: 'answer', text: 'At Recent Corp.' },
      )
      renderSite()
      const panel = await openGuide()
      await ask(panel, 'Has Ada used Docker?')
      const retry = await within(panel).findByRole('button', { name: 'Test try again' })

      // Try again sits in the conversation, just above the field that kept the keyboard.
      await userEvent.tab({ shift: true })
      expect(retry).toHaveFocus()
      await userEvent.keyboard('{Enter}')
      await within(panel).findByText('Yes.')
      await ask(panel, 'Where?')
      await within(panel).findByText('At Recent Corp.')

      // Only answered exchanges go into the history: the timeout itself never does.
      expect(calls[2].body).toMatchObject({
        history: [{ question: 'Has Ada used Docker?', answer: 'Yes.' }],
      })
    })
  })

  it('keeps a question sent while it is answering in the field, and says why', async () => {
    // A Worker that answers only when the test says so.
    let answer: (reply: unknown) => void = () => {}
    const fetch = vi.fn(
      () =>
        new Promise((resolve) => {
          answer = (reply) => resolve({ ok: true, json: async () => reply })
        }),
    )
    vi.stubGlobal('fetch', fetch)
    renderSite()
    const panel = await openGuide()
    const field = within(panel).getByRole('textbox', { name: 'Test your question' })
    await ask(panel, 'Has Ada used Docker?')

    await ask(panel, 'Can I see her CV?')

    // Said in a live region, so that a screen reader reads it out.
    const status = within(panel).getByRole('status')
    expect(status).toHaveTextContent('Test the Guide is still answering')
    expect(field).toHaveValue('Can I see her CV?')
    expect(fetch).toHaveBeenCalledTimes(1)

    answer({ kind: 'answer', text: 'Yes, at Recent Corp.' })

    expect(await within(panel).findByText('Yes, at Recent Corp.')).toBeInTheDocument()
    expect(within(panel).queryByText('Test the Guide is still answering')).not.toBeInTheDocument()
    expect(field).toHaveValue('Can I see her CV?')
  })

  it('opens the preview of the CV asked for, says so, and gives the panel back once closed', async () => {
    guideReplies({
      kind: 'answer',
      text: 'Here is her CV in French.',
      action: { type: 'openCv', language: 'fr' },
    })
    renderSite('/projects/alpha')
    const panel = await openGuide()

    await ask(panel, 'Can I see her CV in French?')

    // The same window as the CV button: both versions, the warning, the download.
    const preview = await screen.findByRole('dialog', { name: 'Test CV in French' })
    expect(await within(preview).findByText('Test preview of /cv-fr.pdf')).toBeInTheDocument()
    expect(within(preview).getByText('Test not the language of the site')).toBeInTheDocument()
    expect(within(preview).getByRole('link', { name: /Test download/ })).toHaveAttribute(
      'href',
      '/cv-fr.pdf',
    )
    const versions = within(preview).getByRole('group', { name: 'Test CV version' })
    await userEvent.click(within(versions).getByRole('button', { name: 'Test CV in English' }))
    expect(preview).toHaveAccessibleName('Test CV in English')
    // The Guide did not move the Visiteur away from the page.
    expect(window.location.pathname).toBe('/projects/alpha')
    expect(within(panel).getByText('Test opened the CV preview')).toBeInTheDocument()

    await userEvent.click(within(preview).getByRole('button', { name: 'Test close' }))

    expect(screen.queryByRole('dialog', { name: /Test CV in/ })).not.toBeInTheDocument()
    const stillOpen = screen.getByRole('dialog', { name: 'Test Guide' })
    expect(within(stillOpen).getByRole('textbox', { name: 'Test your question' })).toHaveFocus()
  })

  it('switches the site to the dark theme when asked, says so, and keeps the conversation', async () => {
    guideReplies({
      kind: 'answer',
      text: 'Here is the dark theme.',
      action: { type: 'setTheme', theme: 'dark' },
    })
    renderSite()
    const panel = await openGuide()

    await ask(panel, 'Make it dark please')

    expect(await within(panel).findByText('Test switched to the dark theme')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Test dark theme' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(within(panel).getByText('Make it dark please')).toBeInTheDocument()
    expect(within(panel).getByText('Here is the dark theme.')).toBeInTheDocument()
    expect(within(panel).getByRole('textbox', { name: 'Test your question' })).toHaveFocus()
  })

  const darkTheme = (theme = 'dark') => ({
    kind: 'answer',
    text: 'Done.',
    action: { type: 'setTheme', theme },
  })

  it('keeps the theme chosen by the Guide for the next visit, and lets the button undo it', async () => {
    guideReplies(darkTheme())
    renderSite()
    await ask(await openGuide(), 'Too bright')
    await screen.findByText('Test switched to the dark theme')
    cleanup()

    renderSite()
    const button = screen.getByRole('button', { name: 'Test dark theme' })
    expect(button).toHaveAttribute('aria-pressed', 'true')

    await userEvent.click(button)
    expect(button).toHaveAttribute('aria-pressed', 'false')
  })

  // The Visit of 2026-12-23 (#27): a French question on the English site got a French
  // answer under an English note.
  it('writes its note in the language of the answer, not of the site', async () => {
    guideReplies({
      kind: 'answer',
      text: 'Voici les liens de contact.',
      language: 'fr',
      action: { type: 'goToSection', sectionId: 'top' },
    })
    renderSite()
    const panel = await openGuide()

    await ask(panel, 'Comment le contacter ?')

    expect(
      await within(panel).findByText('Amené à Haut de page de test de test'),
    ).toBeInTheDocument()
    expect(within(panel).queryByText(/Test took you to/)).not.toBeInTheDocument()
  })

  // A screen reader reads a French answer with a French voice, even on the English site.
  it('marks the answer with the language the Guide answered in', async () => {
    guideReplies({ kind: 'answer', text: 'Voici les liens de contact.', language: 'fr' })
    renderSite()
    const panel = await openGuide()

    await ask(panel, 'Comment le contacter ?')

    expect(await within(panel).findByText('Voici les liens de contact.')).toHaveAttribute(
      'lang',
      'fr',
    )
  })

  it('says the site is already in the theme asked for, and changes nothing', async () => {
    guideReplies(darkTheme('light'))
    renderSite()
    const panel = await openGuide()

    await ask(panel, 'Light mode please')

    expect(await within(panel).findByText('Test already in the light theme')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Test dark theme' })).toHaveAttribute(
      'aria-pressed',
      'false',
    )
  })
})
