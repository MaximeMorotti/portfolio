import type { ProjectText } from '../../projects'

const text: ProjectText = {
  title: 'GUESS.ARC',
  summary:
    'Un projet de recherche en cours pour un client, un élève : prédire ce qui se passera dans le prochain chapitre de One Piece à partir des précédents.',
  context:
    'Projet de semestre à l’EPF, démarré en septembre 2026 et toujours en cours, pour un client qui est un élève. C’est un projet de recherche : à partir des chapitres 1 à n de One Piece, prédire les événements du chapitre n+1. Une règle guide tous les choix : au chapitre t, le modèle ne doit savoir que ce qu’un lecteur sait au chapitre t, sinon ses scores sont trompeurs. Les données viennent du wiki anglais de la série, traité en couches bronze, silver et gold.',
  role: 'Projet d’équipe de quatre élèves : j’ai travaillé sur toutes les parties, surtout la recherche. Avec l’équipe, j’ai choisi l’architecture : une suite d’étapes (texte, entités, événements, graphe de connaissances) fusionnées puis lues par un réseau récurrent (GRU), chaque étape devant prouver son utilité par une ablation. J’ai mené la vectorisation des chapitres : après avoir comparé plusieurs options, nous avons retenu un encodeur pré-entraîné, gelé et exécuté en local : il ne laisse passer aucune information du futur et tourne sans GPU. J’ai aussi mené la recherche sur le graphe de connaissances : étude des articles sur les graphes temporels et les relations entre personnages de fiction, puis une proposition de graphe qui garde en mémoire, chapitre après chapitre, qui est lié à qui.',
  result:
    'Les données sont prêtes et vérifiées pour tous les chapitres parus : texte, entités et vecteurs des chapitres. La recherche a déjà orienté le projet : l’équipe a abandonné une première approche qui devinait les noms avec des outils génériques pour s’appuyer sur les liens du wiki, et le graphe de connaissances n’est retenu que s’il améliore vraiment la prédiction. L’extraction des événements puis le modèle sont les étapes suivantes.',
  imageAlts: {
    pipeline:
      'Schéma du pipeline prévu, en français. Les textes des chapitres 1 à t passent par la vectorisation, l’extraction des entités et l’extraction des événements, puis par un graphe de connaissances, un état narratif et une fusion, avant un GRU et un classifieur qui prédisent les événements du chapitre t+1. Le chapitre t+1 reste caché et sert seulement à noter le modèle (F1, précision@K).',
  },
}

export default text
