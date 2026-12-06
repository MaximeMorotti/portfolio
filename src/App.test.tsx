import { render, screen } from '@testing-library/react'
import App from './App'
import type { Content, Language } from './content'

// Small fake content: tests must not break each time Maxime edits his real texts.
const testContent: Record<Language, Content> = {
  en: { profile: { name: 'Ada Example', title: 'Test Engineer' } },
  fr: { profile: { name: 'Ada Exemple', title: 'Ingénieure de test' } },
}

const getTestContent = (language: Language) => testContent[language]

describe('the site', () => {
  it('shows the name and title on the home page, in English by default', () => {
    render(<App getContent={getTestContent} />)

    expect(screen.getByRole('heading', { level: 1, name: 'Ada Example' })).toBeInTheDocument()
    expect(screen.getByText('Test Engineer')).toBeInTheDocument()
  })
})
