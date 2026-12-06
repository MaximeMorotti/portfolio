import { getContent as getRealContent, type Content, type Language } from './content'
import { LanguageSwitch } from './language/LanguageSwitch'
import { useDocumentMeta } from './language/useDocumentMeta'
import { useLanguage } from './language/useLanguage'
import { Home } from './sections/Home'

type AppProps = {
  // Tests pass a small fake content here; the real site uses the default.
  getContent?: (language: Language) => Content
}

export default function App({ getContent = getRealContent }: AppProps) {
  const { language, setLanguage } = useLanguage()
  const content = getContent(language)
  useDocumentMeta(language, content.meta)

  return (
    <>
      <header className="fixed top-0 right-0 p-4">
        <LanguageSwitch
          labels={content.ui.languageSwitch}
          language={language}
          onChange={setLanguage}
        />
      </header>
      <main className="min-h-screen bg-white">
        <Home profile={content.profile} />
      </main>
    </>
  )
}
