import { useEffect } from 'react'
import type { Language, PageMeta } from '../content'

// The page <head> lives outside React's tree, so we update it by hand.
// useEffect runs this code after each render where `language` or `meta` changed.
export function useDocumentMeta(language: Language, meta: PageMeta) {
  useEffect(() => {
    document.documentElement.lang = language
    document.title = meta.title

    let description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!description) {
      description = document.createElement('meta')
      description.name = 'description'
      document.head.appendChild(description)
    }
    description.content = meta.description
  }, [language, meta])
}
