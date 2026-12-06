import type { LocaleContent } from '../types'

export const fr: LocaleContent = {
  meta: {
    title: 'Maxime Morotti – Data & AI Engineer',
    description: 'Maxime Morotti, Data & AI Engineer : expériences, projets et compétences.',
  },
  profile: {
    name: 'Maxime Morotti',
    title: 'Data & AI Engineer',
  },
  ui: {
    languageSwitch: {
      label: "Langue d'affichage",
      options: { en: 'EN', fr: 'FR' },
    },
    projects: {
      heading: 'Projets',
      kinds: {
        internship: 'Stage',
        semesterProject: 'Projet de semestre',
        courseProject: 'Projet de cours',
      },
      context: 'Contexte',
      role: 'Mon rôle',
      stack: 'Stack',
      result: 'Résultat',
      repository: 'Voir le code',
      codeNotPublic: 'Code non public',
      backHome: "Retour à l'accueil",
    },
  },
}
