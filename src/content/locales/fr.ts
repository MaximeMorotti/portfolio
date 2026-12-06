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
  experiences: {
    ntico: {
      role: 'Stagiaire ingénieur Data & IA',
      company: 'NTICO Services',
      companyDescription: 'Entreprise de services du numérique (ESN)',
      place: 'Montpellier, France',
      summary:
        "J'ai construit le système seul, encadré par mon tuteur Emmanuel Santerne, avec des points d'avancement plusieurs fois par semaine et des réunions agiles pour décider des étapes suivantes.",
      highlights: [
        "Conception d'un pipeline de 5 agents IA (stratège, rédacteur, humaniseur, SEO, codeur) orchestrés avec n8n et des LLM pour rédiger des articles techniques optimisés SEO.",
        "Mise en place d'un RAG (PostgreSQL + pgvector) qui ancre les agents dans la documentation interne et réduit les hallucinations.",
        "Développement d'une application web Python/Flask avec publication automatique sur WordPress, mise en production chez NTICO comme outil interne.",
        "Un premier jet complet (recherche, images, mise en forme, publication) est prêt à relire en 25 minutes au lieu d'une matinée de travail d'expert.",
        "L'agent SEO réécrit chaque article jusqu'à un score de 75 ; les articles dépassent 85.",
      ],
    },
    colas: {
      role: "Ouvrier de chantier (stage, puis mission d'intérim)",
      company: 'COLAS, groupe Bouygues',
      place: 'Hérault, France',
      highlights: [
        'Construction de parkings et de routes, puis réembauche en intérim pour un mois supplémentaire.',
      ],
    },
    tutoring: {
      role: 'Professeur particulier en mathématiques et physique',
      period: 'En parallèle des études',
      highlights: [],
    },
  },
  skills: {
    // Les groupes et les noms du CV (CI/CD ajouté : la spec cite le TP guidé Devops comme preuve).
    groups: {
      data: 'Data & BI',
      ai: 'Intelligence artificielle',
      programming: 'Programmation',
      cloud: 'Cloud & DevOps',
      office: 'Bureautique',
    },
    names: {
      spark: 'Spark',
      airflow: 'Airflow',
      'power-bi': 'Power BI',
      'data-modelling': 'Modélisation de données',
      'machine-learning': 'Machine learning',
      llm: 'LLM',
      rag: 'RAG',
      'multi-agent': 'Orchestration multi-agents (n8n)',
      python: 'Python',
      sql: 'SQL',
      vba: 'VBA',
      'html-css-js': 'HTML/CSS/JS',
      gcp: 'GCP',
      azure: 'Azure',
      docker: 'Docker',
      kubernetes: 'Kubernetes',
      linux: 'Linux',
      'ci-cd': 'CI/CD',
      'microsoft-365': 'Microsoft 365',
      'google-workspace': 'Google Workspace',
    },
  },
  guidedLabs: {
    devops: { name: 'DevOps' },
    'nlp-project': { name: 'Projet NLP' },
    mathutrice: { name: 'MATHutrice (fork)' },
  },
  ui: {
    languageSwitch: {
      label: "Langue d'affichage",
      options: { en: 'EN', fr: 'FR' },
    },
    experiences: {
      heading: 'Expériences',
      month: 'mois',
      months: 'mois',
      projectLink: 'Voir comment le système a été construit',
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
      skills: 'Compétences',
      stack: 'Autres outils',
      result: 'Résultat',
      repository: 'Voir le code',
      codeNotPublic: 'Code non public',
      backHome: "Retour à l'accueil",
    },
    skills: {
      heading: 'Compétences',
      intro: "Cliquez sur une compétence pour voir les projets et expériences où je l'ai utilisée.",
      experience: 'Expérience',
      guidedLab: 'TP guidé',
    },
  },
}
