// PROTOTYPE (branche prototype/style-portfolio) : le style validé par Maxime, l'accueil
// « Final » et sa Fiche projet. Affiché par défaut en développement ; ?variant=actuel
// montre le site actuel.
import { useState } from 'react'
import { useLocation } from 'react-router'
import type { Content, Language } from '../content'
import { Footer } from '../sections/Footer'
import { FinalHome } from './FinalHome'
import { ProjectPrototype } from './ProjectPrototype'

type Props = {
  content: Content
  language: Language
  setLanguage: (l: Language) => void
}

export function StylePrototype(props: Props) {
  const [dark, setDark] = useState(
    () => window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false,
  )
  const { pathname } = useLocation()
  const variantProps = { ...props, dark, toggleDark: () => setDark(!dark) }
  return (
    <div className={dark ? 'dark' : ''}>
      {pathname.startsWith('/projects/') ? (
        <ProjectPrototype {...variantProps} />
      ) : (
        <FinalHome {...variantProps} />
      )}
      {/* Contact and both CVs, on every page. */}
      <Footer
        contact={props.content.contact}
        labels={props.content.ui.contact}
        language={props.language}
      />
    </div>
  )
}
