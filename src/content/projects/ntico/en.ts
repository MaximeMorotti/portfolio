import type { ProjectText } from '../../projects'

const text: ProjectText = {
  title: 'NTICO multi-agent system',
  summary:
    'A pipeline of 5 AI agents that turns a brief into an SEO technical article ready for review, put into production at NTICO.',
  context:
    'Data & AI engineering internship at NTICO Services, an IT consulting and digital services company in Montpellier (September 2025 to January 2026). To stand out among hundreds of IT consulting firms, NTICO publishes technical blog articles that must rank well on Google, and each one took an expert a full morning. The goal: a tool that turns the information an employee gives into an SEO-friendly article, ready to be reviewed.',
  role: 'I built the whole system alone, supervised by my tutor, with progress reviews several times a week and agile meetings to decide the next steps. I designed the agent workflow in n8n and its prompts, the RAG database, the Flask web app (project sessions, chatbot, PDF and YouTube import, Google sign-in, live progress) and the WordPress publishing.',
  result:
    'A pipeline of 5 AI agents (strategist, writer, humanizer, SEO, coder), put into production at NTICO. A complete first draft (research, images, layout, WordPress draft) is ready for review in 25 minutes instead of a morning of expert work. The SEO agent rewrites the article until it reaches a score of 75, and the articles score above 85. The diagram below is redrawn for this site.',
  imageAlts: {
    architecture:
      'Architecture diagram. At the top, the Flask web app: project sessions, a chatbot that gathers the brief and proposes an outline, PDF and YouTube import, Google sign-in. It sends the brief to n8n, which reports live progress back over SSE. Inside the n8n orchestration, five agents follow one another: 1, the strategist (research, guideline); 2, the writer (first draft); 3, the humanizer (readable, engaging tone); 4, SEO, which scores the article and loops back to rewrite it while the score is below 75; 5, the coder (HTML, CSS and JavaScript layout). A RAG database, PostgreSQL with pgvector, grounds the strategist and the writer. From the SEO-ready text, an image-prompt agent writes one prompt per paragraph for image generation. The article and its images become a WordPress draft, then an administrator reviews it before publication.',
  },
}

export default text
