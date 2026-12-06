import type { LocaleContent } from '../types'

export const en: LocaleContent = {
  meta: {
    title: 'Maxime Morotti – Data & AI Engineer',
    description: 'Maxime Morotti, Data & AI Engineer: experience, projects and skills.',
  },
  profile: {
    name: 'Maxime Morotti',
    title: 'Data & AI Engineer',
    lookingFor:
      'Looking for a 6-month end-of-studies internship from February 2027 · open to international relocation',
    photoAlt: 'Portrait of Maxime Morotti',
  },
  about: [
    'I am a final-year engineering student in the Data Engineering major at EPF, in Montpellier. During my internship at NTICO, I designed and delivered an LLM multi-agent system on my own, from the data architecture to an internal tool the company now uses.',
    'What I enjoy most is turning complex problems into simple, useful tools. Over 15 years of competitive judo made me rigorous and persistent, and teaching judo and volunteering gave me a real team spirit.',
  ],
  education: {
    degrees: [
      {
        id: 'epf',
        title: "Diplôme d'ingénieur (Master's degree in Engineering), Data Engineering major",
        school: 'EPF Engineering School',
        place: 'Montpellier, France',
        period: '2022 – 2027',
        highlights: [
          '4th-year average: 16.35/20 (4.0 GPA)',
          'Main courses: data architecture, Big Data, DevOps, machine learning',
          'Including a 2-year integrated preparatory programme',
        ],
      },
      {
        id: 'baccalaureate',
        title: 'French Baccalauréat, science track, with honours',
        school: 'Lycée Georges Pompidou',
        place: 'Castelnau-le-Lez, France',
        period: '2022',
        highlights: ['Maths, physics and chemistry, life and earth sciences'],
      },
    ],
    languages: [
      { id: 'french', name: 'French', level: 'Native' },
      { id: 'english', name: 'English', level: 'B2 · TOEIC 925/990' },
      { id: 'spanish', name: 'Spanish', level: 'B1' },
    ],
  },
  engagements: [
    {
      id: 'judo-instructor',
      role: 'Assistant judo instructor',
      organisation: 'Olympique Judo Castelnau',
      place: 'Castelnau-le-Lez, France',
      period: 'Since 2025',
      description:
        "I teach the weekly kata class and assist the instructor in two children's classes a week.",
    },
    {
      id: 'restos-du-coeur',
      role: 'Volunteer',
      organisation: 'Les Restos du Cœur (food-aid charity)',
      place: 'Vendargues and Montpellier, France',
      period: 'June 2024',
      description:
        'I prepared food-aid orders at the regional warehouse, then served meals in Montpellier.',
    },
  ],
  interests: [
    { id: 'judo', name: 'Judo', detail: '2nd dan black belt, competing since age 4' },
    { id: 'guitar', name: 'Guitar', detail: '5 years of lessons (folk and classical)' },
    { id: 'climbing', name: 'Climbing' },
    { id: 'boxing', name: 'Boxing' },
    { id: 'swimming', name: 'Swimming' },
  ],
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
  skills: {
    // The groups and names of the CV (CI/CD added: the spec cites the Devops TP guidé as its proof).
    groups: {
      data: 'Data & BI',
      ai: 'AI',
      programming: 'Programming',
      cloud: 'Cloud & DevOps',
      office: 'Office tools',
    },
    names: {
      spark: 'Spark',
      airflow: 'Airflow',
      'power-bi': 'Power BI',
      'data-modelling': 'Data modelling',
      'machine-learning': 'Machine learning',
      llm: 'LLMs',
      rag: 'RAG',
      'multi-agent': 'Multi-agent orchestration (n8n)',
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
    'nlp-project': { name: 'NLP project' },
    mathutrice: { name: 'MATHutrice (fork)' },
  },
  ui: {
    languageSwitch: {
      label: 'Display language',
      options: { en: 'EN', fr: 'FR' },
    },
    about: {
      heading: 'About',
    },
    education: {
      heading: 'Education',
      languages: 'Languages',
    },
    engagements: {
      heading: 'Volunteering & interests',
      engagements: 'Volunteering',
      interests: 'Interests',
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
      skills: 'Skills',
      stack: 'Other tools',
      result: 'Result',
      repository: 'See the code',
      codeNotPublic: 'Code not public',
      backHome: 'Back to home',
    },
    skills: {
      heading: 'Skills',
      intro: 'Click a skill to see the projects and experience where I used it.',
      experience: 'Experience',
      guidedLab: 'Guided lab',
    },
    contact: {
      heading: 'Contact',
      email: 'E-mail',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      cvHeading: 'CV',
      cvs: { en: 'CV in English', fr: 'CV in French' },
      preview: 'Preview',
      download: 'Download',
      close: 'Close',
      loading: 'Loading the preview…',
      previewError: 'The preview cannot be shown here. You can still download the CV.',
      headerCv: 'Download CV',
      version: 'CV version',
      languageWarning: 'This CV is in French, while you are reading the site in English.',
    },
  },
}
