/* eslint-disable react-refresh/only-export-components -- PROTOTYPE jetable */
// PROTOTYPE jetable (branche prototype/style-portfolio) : l'accueil « Final », et trois
// versions de la Fiche projet, via ?variant=E1|E2|E3|E4 (E4 par défaut). Le paramètre suit les liens : la
// version 1 d'un projet mène à la version 1 des autres.
// ?variant=F1|F2|F3 garde les anciennes mises en page de la Formation et des Compétences.
import { useState } from 'react'
import { useLocation } from 'react-router'
import type { Content, Language } from '../content'
import { FinalHome, type Layout } from './FinalHome'
import { ProjectPrototype, projectStyleNames, type ProjectStyle } from './ProjectPrototype'

const styles: ProjectStyle[] = [4, 1, 2, 3]

// The first one is the default: http://localhost:5173/ shows E4, with no ?variant.
export const DEFAULT_VARIANT = 'E4'

export const prototypeVariants = [
  ...styles.map((style) => ({ key: `E${style}`, name: `Final · ${projectStyleNames[style]}` })),
  { key: 'actuel', name: 'Site actuel' },
]

type Props = {
  variant: string
  content: Content
  language: Language
  setLanguage: (l: Language) => void
}

export function StylePrototype({ variant, ...props }: Props) {
  const [dark, setDark] = useState(
    () => window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false,
  )
  const { pathname } = useLocation()
  const variantProps = { ...props, dark, toggleDark: () => setDark(!dark) }
  const number = Number(variant.slice(1))
  if (![1, 2, 3, 4].includes(number)) return null

  let page = null
  if (variant[0] === 'E')
    page = pathname.startsWith('/projects/') ? (
      <ProjectPrototype style={number as ProjectStyle} {...variantProps} />
    ) : (
      <FinalHome {...variantProps} />
    )
  if (variant[0] === 'F' && number < 4 && pathname === '/')
    page = (
      <FinalHome
        educationLayout={number as Layout}
        skillsLayout={number as Layout}
        {...variantProps}
      />
    )
  return <div className={dark ? 'dark' : ''}>{page}</div>
}
