import { getContent as getRealContent, type Content, type Language } from './content'
import { Home } from './sections/Home'

type AppProps = {
  // Tests pass a small fake content here; the real site uses the default.
  getContent?: (language: Language) => Content
}

export default function App({ getContent = getRealContent }: AppProps) {
  const content = getContent('en')

  return (
    <main className="min-h-screen bg-white">
      <Home profile={content.profile} />
    </main>
  )
}
