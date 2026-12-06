import type { ProjectText } from '../../projects'

const text: ProjectText = {
  title: 'OceENS',
  summary:
    'La nouvelle plateforme d’évaluation des enseignements de l’EPF, dont notre équipe a construit la base ; elle sert aujourd’hui à tous les élèves de l’école.',
  context:
    'Projet de semestre à l’EPF, mené en méthode agile de mars à août 2026, avec l’école comme client. L’EPF voulait remplacer son outil d’évaluation des enseignements : les responsables de majeure créent des questionnaires, les élèves y répondent, puis les réponses sont exportées, visualisées et résumées par un LLM. Notre équipe a construit le squelette de l’application, le modèle de données et le site. Le responsable de la majeure a ensuite repris le projet, l’a affiné et l’a mis en production.',
  role: 'Projet d’équipe de six élèves : j’ai travaillé sur toutes les parties. J’ai fait les premières pages (accueil, paramétrage), participé au passage de Flask à FastAPI, unifié la base de données et la gestion des rôles à la connexion, ajouté les tableaux de bord avec la participation aux questionnaires, la visualisation des réponses et l’export CSV, et corrigé le générateur de résumés par LLM.',
  result:
    'Une preuve de concept qui a convaincu l’école : finalisée par le responsable de la majeure, la plateforme est aujourd’hui utilisée par tous les élèves et les responsables de majeure de l’EPF. Le code est public dans l’organisation de l’école.',
  imageAlts: {},
}

export default text
