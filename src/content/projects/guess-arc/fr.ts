import type { ProjectText } from '../../projects'

const text: ProjectText = {
  title: 'GUESS.ARC',
  summary:
    'Un projet de recherche en cours pour un client particulier : prédire ce qui se passera dans le prochain chapitre de One Piece à partir des précédents.',
  context:
    'Projet de semestre à l’EPF, démarré en septembre 2026 et toujours en cours, pour un client particulier. C’est un projet de recherche : à partir des chapitres 1 à n de One Piece, prédire le contenu du chapitre n+1. Une règle guide tout le projet : au chapitre t, le modèle ne doit savoir que ce qu’un lecteur sait au chapitre t, sinon ses scores sont trompeurs. Les données viennent du wiki anglais de la série, traité en couches bronze, silver et gold ; le modèle prévu est un réseau récurrent (GRU).',
  role: 'Projet d’équipe de quatre élèves : j’ai travaillé sur toutes les parties. J’ai vérifié que la source de données était exploitable, mis en place le projet, repris le pipeline sur une base saine jusqu’à la couche silver quand l’équipe a abandonné sa première approche, et porté la qualité : exigences validées avec le client, tests lancés à chaque modification (CI) et documentation.',
  result:
    'Les 1 193 chapitres parus sont ingérés et vérifiés. L’extraction des entités trouve 2 534 entités (personnages, lieux, équipages…) et 67 923 mentions, avec une précision estimée à 97,8 % et 116 tests automatisés. Le rappel (53,9 %, objectif 95 %) reste un point ouvert, surtout limité par le texte source. La modélisation est l’étape suivante.',
  imageAlts: {
    pipeline:
      'Schéma du pipeline prévu, en français. Les textes des chapitres 1 à t passent par la vectorisation, l’extraction des entités et l’extraction des événements, puis par un graphe de connaissances, un état narratif et une fusion, avant un GRU et un classifieur qui prédisent les événements du chapitre t+1. Le chapitre t+1 reste caché et sert seulement à noter le modèle (F1, précision@K).',
  },
}

export default text
