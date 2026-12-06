import type { LocaleContent } from '../types'

export const en: LocaleContent = {
  meta: {
    title: 'Maxime Morotti – Data & AI Engineer',
    description: 'Maxime Morotti, Data & AI Engineer: experience, projects and skills.',
  },
  profile: {
    name: 'Maxime Morotti',
    title: 'Data & AI Engineer',
  },
  experiences: {
    ntico: {
      role: 'Data & AI Engineering Intern',
      company: 'NTICO Services',
      companyDescription: 'IT consulting and digital services company',
      place: 'Montpellier, France',
      summary:
        'I built the system alone, supervised by my tutor Emmanuel Santerne, with progress reviews several times a week and agile meetings to decide the next steps.',
      highlights: [
        'Designed a pipeline of 5 AI agents (strategist, writer, humanizer, SEO, coder) orchestrated with n8n and LLMs to write SEO technical articles.',
        'Built a RAG architecture (PostgreSQL + pgvector) that grounds the agents in internal documentation and reduces hallucinations.',
        'Developed a Python/Flask web app with automated WordPress publishing, put into production at NTICO as an internal tool.',
        'A complete first draft (research, images, layout, publishing) is ready for review in 25 minutes instead of a morning of expert work.',
        'The SEO agent rewrites each article until it reaches a score of 75; the articles score above 85.',
      ],
    },
    colas: {
      role: 'Site worker (internship, then temporary contract)',
      company: 'COLAS, Bouygues group',
      place: 'Hérault, France',
      highlights: [
        'Built car parks and roads, then was rehired for one extra month as a temporary worker.',
      ],
    },
    tutoring: {
      role: 'Private tutor in maths and physics',
      period: 'Alongside my studies',
      highlights: [],
    },
  },
  ui: {
    languageSwitch: {
      label: 'Display language',
      options: { en: 'EN', fr: 'FR' },
    },
    experiences: {
      heading: 'Experience',
      month: 'month',
      months: 'months',
      projectLink: 'See how the system was built',
    },
    projects: {
      heading: 'Projects',
      kinds: {
        internship: 'Internship',
        semesterProject: 'Semester project',
        courseProject: 'Course project',
      },
      context: 'Context',
      role: 'My role',
      stack: 'Stack',
      result: 'Result',
      repository: 'See the code',
      codeNotPublic: 'Code not public',
      backHome: 'Back to home',
    },
  },
}
