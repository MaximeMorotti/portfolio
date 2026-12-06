/* eslint-disable react-refresh/only-export-components -- PROTOTYPE jetable */
// PROTOTYPE jetable (branche prototype/style-portfolio) : trois mises en page de la page
// d'accueil, à comparer avec le site actuel, sur la route « / » via ?variant=A|B|C.
import { useState } from 'react'
import type { Content, Language } from '../content'
import * as A from './VariantA'
import * as B from './VariantB'
import * as C from './VariantC'
import * as D from './VariantD'

export const prototypeVariants = [
  { key: 'actuel', name: 'Site actuel' },
  { key: 'A', name: A.name },
  { key: 'B', name: B.name },
  { key: 'D', name: D.name },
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
  const variantProps = { ...props, dark, toggleDark: () => setDark(!dark) }
  return (
    <div className={dark ? 'dark' : ''}>
      {variant === 'A' && <A.VariantA {...variantProps} />}
      {variant === 'B' && <B.VariantB {...variantProps} />}
      {variant === 'C' && <C.VariantC {...variantProps} />}
      {variant === 'D' && <D.VariantD {...variantProps} />}
    </div>
  )
}
