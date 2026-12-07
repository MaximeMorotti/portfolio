import type { LocaleContent } from '../types'

export const fr: LocaleContent = {
  meta: {
    title: 'Maxime Morotti – Data & AI Engineer',
    description: 'Maxime Morotti, Data & AI Engineer : expériences, projets et compétences.',
  },
  profile: {
    name: 'Maxime Morotti',
    title: 'Data & AI Engineer',
    lookingFor: "Stage de 6 mois · février 2027 · mobile à l'international",
    photoAlt: 'Portrait de Maxime Morotti',
  },
  highlights: [
    {
      id: 'degree',
      value: "Diplôme d'ingénieur",
      detail: 'Master Data & IA · EPF',
      href: 'https://www.epf.fr/formations/majeure-data-and-ai',
    },
    {
      id: 'experience',
      value: '4 mois',
      label: "d'expérience en data & IA",
      detail: '6 mois en ingénierie, avec Colas',
      href: '#experience',
    },
    { id: 'toeic', value: '925', label: 'au TOEIC' },
    { id: 'judo', value: '15+', label: 'ans de judo en compétition' },
  ],
  about: [
    "Je suis élève ingénieur en dernière année à l'EPF, à Montpellier, en majeure Data Engineering. Pendant mon stage chez NTICO, j'ai conçu et livré seul un système multi-agents LLM, de l'architecture de données jusqu'à un outil interne utilisé par l'entreprise.",
    "Ce que je préfère, c'est transformer des problèmes complexes en outils simples et utiles. Plus de 15 ans de judo en compétition m'ont rendu rigoureux et persévérant, et l'enseignement du judo comme le bénévolat m'ont donné un vrai esprit d'équipe.",
  ],
  education: {
    degrees: [
      {
        id: 'epf',
        title: "Diplôme d'ingénieur (grade de Master), majeure Data Engineering",
        school: "EPF École d'ingénieurs",
        place: 'Montpellier, France',
        period: '2022 – 2027',
        highlights: [
          'Moyenne de 4e année : 16,35/20 (4,0 GPA)',
          'Cours principaux : architecture de données, Big Data, DevOps, machine learning',
          'Dont 2 ans de cycle préparatoire intégré',
        ],
      },
      {
        id: 'baccalaureate',
        title: 'Baccalauréat général scientifique, mention Bien',
        school: 'Lycée Georges Pompidou',
        place: 'Castelnau-le-Lez, France',
        period: '2022',
        highlights: ['Maths, physique-chimie, SVT'],
      },
    ],
    languages: [
      { id: 'french', name: 'Français', level: 'Langue maternelle' },
      { id: 'english', name: 'Anglais', level: 'B2 · TOEIC 925/990' },
      { id: 'spanish', name: 'Espagnol', level: 'B1' },
    ],
  },
  engagements: [
    {
      id: 'judo-instructor',
      role: 'Assistant professeur de judo',
      organisation: 'Olympique Judo Castelnau',
      place: 'Castelnau-le-Lez, France',
      period: 'Depuis 2025',
      description:
        "J'anime le cours hebdomadaire de kata et j'assiste le professeur sur deux cours enfants par semaine.",
    },
    {
      id: 'restos-du-coeur',
      role: 'Bénévole',
      organisation: 'Les Restos du Cœur',
      place: 'Vendargues et Montpellier, France',
      period: 'Juin 2024',
      description:
        "J'ai préparé les commandes à l'entrepôt régional, puis servi les repas aux bénéficiaires à Montpellier.",
    },
  ],
  interests: [
    {
      id: 'judo',
      name: 'Judo',
      detail: "Ceinture noire 2e dan, en compétition depuis l'âge de 4 ans",
    },
    { id: 'guitar', name: 'Guitare', detail: '5 ans de cours (folk et classique)' },
    { id: 'climbing', name: 'Escalade' },
    { id: 'boxing', name: 'Boxe' },
    { id: 'swimming', name: 'Natation' },
  ],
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
    topBar: {
      title: 'Portfolio',
      darkTheme: 'Thème sombre',
      menu: 'Menu',
      sections: 'Sections',
      skipToContent: 'Aller au contenu',
    },
    home: {
      seeProjects: 'Voir mes projets',
    },
    languageSwitch: {
      label: "Langue d'affichage",
      options: { en: 'EN', fr: 'FR' },
    },
    about: {
      heading: 'À propos',
    },
    education: {
      heading: 'Formation',
      languages: 'Langues',
    },
    engagements: {
      heading: "Engagements et centres d'intérêt",
      navLabel: 'Engagements',
      engagements: 'Engagements bénévoles',
      interests: "Centres d'intérêt",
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
      skillCount: 'compétences',
      alsoProvenBy: 'Aussi prouvée par',
      onlyHere: 'Prouvée par ce seul projet pour l’instant.',
      previous: 'Projet précédent',
      next: 'Projet suivant',
    },
    skills: {
      heading: 'Compétences',
      intro: 'Survolez ou touchez une compétence pour voir ce qui la prouve.',
      provenBy: 'Prouvée par',
      noProof: 'Sur le CV, pas encore de projet sur le site.',
      experience: 'Expérience',
      guidedLab: 'TP guidé',
    },
    contact: {
      heading: 'Contact',
      email: 'E-mail',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      cvHeading: 'CV',
      cvs: { en: 'CV en anglais', fr: 'CV en français' },
      preview: 'Aperçu',
      download: 'Télécharger',
      close: 'Fermer',
      loading: "Chargement de l'aperçu…",
      previewError:
        "L'aperçu ne peut pas s'afficher ici. Vous pouvez quand même télécharger le CV.",
      headerCv: 'Télécharger le CV',
      version: 'Version du CV',
      languageWarning: 'Ce CV est en anglais, alors que vous lisez le site en français.',
    },
  },
}
