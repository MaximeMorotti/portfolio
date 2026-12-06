import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'
import type { Content, Language } from './content'

// Small fake content: tests must not break each time Maxime edits his real texts.
const testContent: Record<Language, Content> = {
  en: {
    meta: { title: 'Ada Example – portfolio', description: 'Test description' },
    profile: { name: 'Ada Example', title: 'Test Engineer' },
    ui: { languageSwitch: { label: 'Test language', options: { en: 'EN', fr: 'FR' } } },
  },
  fr: {
    meta: { title: 'Ada Exemple – portfolio', description: 'Description de test' },
    profile: { name: 'Ada Exemple', title: 'Ingénieure de test' },
    ui: { languageSwitch: { label: 'Langue de test', options: { en: 'EN', fr: 'FR' } } },
  },
}

const getTestContent = (language: Language) => testContent[language]

const pageDescription = () =>
  document.querySelector('meta[name="description"]')?.getAttribute('content')

const renderSite = () => render(<App getContent={getTestContent} />)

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
