import type { ProjectText } from '../../projects'

const text: ProjectText = {
  title: 'Système multi-agents NTICO',
  summary:
    'Un pipeline de 5 agents IA qui transforme un brief en article technique SEO prêt à relire, mis en production chez NTICO.',
  context:
    'Stage d’élève ingénieur Data & IA chez NTICO Services, entreprise de services numériques à Montpellier (septembre 2025 à janvier 2026). Pour se démarquer parmi des centaines d’ESN, NTICO publie des articles de blog techniques qui doivent bien se classer sur Google, et chacun demandait une matinée de travail à un expert. L’objectif : un outil qui transforme les informations données par un collaborateur en article optimisé pour le SEO, prêt à être relu.',
  role: 'J’ai construit tout le système seul, encadré par mon tuteur, avec des points d’avancement plusieurs fois par semaine et des réunions agiles pour décider des étapes suivantes. J’ai conçu le workflow des agents dans n8n et leurs prompts, la base RAG, l’application web Flask (sessions par projet, chatbot, import de PDF et de vidéos YouTube, connexion Google, suivi en temps réel) et la publication sur WordPress.',
  result:
    'Un pipeline de 5 agents IA (stratège, rédacteur, humanizer, SEO, codeur), mis en production chez NTICO. Un premier jet complet (recherche, images, mise en page, brouillon WordPress) est prêt à relire en 25 minutes au lieu d’une matinée de travail d’expert. L’agent SEO réécrit l’article jusqu’à atteindre une note de 75, et les articles dépassent 85. Le schéma ci-dessous est redessiné pour ce site.',
  imageAlts: {
    architecture:
      'Schéma d’architecture. En haut, l’application web Flask : sessions par projet, chatbot qui recueille le brief et propose un plan, import de PDF et de vidéos YouTube, connexion Google. Elle envoie le brief à n8n, qui lui renvoie la progression en temps réel par SSE. Dans l’orchestration n8n, cinq agents s’enchaînent : 1, le stratège (recherche, ligne directrice) ; 2, le rédacteur (premier jet) ; 3, le humanizer (ton lisible et engageant) ; 4, le SEO, qui note l’article et le renvoie en réécriture tant que la note est sous 75 ; 5, le codeur (mise en page HTML, CSS et JavaScript). Une base RAG, PostgreSQL avec pgvector, ancre le stratège et le rédacteur. À partir du texte optimisé, un agent de prompts d’images écrit un prompt par paragraphe pour la génération d’images. L’article et ses images deviennent un brouillon WordPress, puis un administrateur le relit avant publication.',
  },
}

export default text
