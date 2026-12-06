import type { ProjectText } from '../../projects'

const text: ProjectText = {
  title: 'Suggestion de tags Stack Overflow',
  summary:
    'Une preuve de concept qui suggère les tags d’une question Stack Overflow à partir de son titre, en comparant un modèle classique et un BERT fine-tuné.',
  context:
    'Projet de cours à l’EPF. L’objectif : lire le titre d’une question Stack Overflow et suggérer jusqu’à 5 tags, chacun avec un score de confiance. La POC réussit si un modèle a au moins 85 % de tags suggérés corrects (précision) tout en proposant une suggestion pour au moins 50 % des questions (couverture). Deux approches sont comparées sur le même découpage des données : un modèle classique (TF-IDF et régression logistique) et un modèle de la famille BERT fine-tuné.',
  role: 'J’ai construit toute la chaîne : préparation des données et découpage fixe entraînement/validation/test, les deux modèles, le réglage du seuil de confiance de chaque modèle sur la validation, l’évaluation sur le jeu de test, et une petite application web pour entraîner les modèles en suivant leur progression et comparer leurs suggestions côte à côte.',
  result:
    'Aucun modèle n’atteint les deux objectifs, et le rapport le dit clairement. Le modèle classique est le meilleur : 87,9 % de précision avec une suggestion pour 43,8 % des questions, contre 83,3 % et 31,1 % pour DistilBERT (entraîné sur CPU). Le rapport donne les pistes suivantes par gain attendu : moyenner les deux modèles, entraîner un BERT plus grand sur GPU, et un seuil par tag.',
  imageAlts: {
    results:
      'Graphique en barres des résultats sur le jeu de test. Précision : modèle classique 87,9 %, modèle BERT 83,3 %, objectif 85 %. Couverture : modèle classique 43,8 %, modèle BERT 31,1 %, objectif 50 %.',
  },
}

export default text
