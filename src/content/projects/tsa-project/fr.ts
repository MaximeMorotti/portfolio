import type { ProjectText } from '../../projects'

const text: ProjectText = {
  title: 'Prévoir les recherches Google pour « Cadeau »',
  summary:
    'Une analyse de série temporelle de bout en bout : nettoyer, décomposer et prévoir 12 mois de recherches Google, puis comparer honnêtement la méthode classique et Prophet.',
  context:
    'Projet de cours d’analyse de séries temporelles à l’EPF (octobre à décembre 2026). La série : l’intérêt mondial pour le mot « Cadeau » sur Google Trends, chaque mois de 2004 à 2026 (273 mois), avec un pic chaque décembre, une tendance qui monte par vagues et quelques accidents comme le confinement de mars 2020. Le but : la traiter de bout en bout avec les méthodes du cours, prévoir les 12 mois suivants, puis comparer avec un modèle automatique.',
  role: 'En binôme avec Léopold Stiffel, contributeur principal. Nous avons fait l’analyse « à la main » : nettoyage, test du schéma additif ou multiplicatif, ANOVA, correction des valeurs aberrantes, décomposition par moyenne mobile et coefficients saisonniers, prévision et backtest sur la dernière année cachée. Puis une modélisation Prophet en 15 étapes, de modèles de référence simples jusqu’à la validation croisée dans le temps.',
  result:
    'Sur la dernière année, cachée aux modèles, Prophet fait la plus petite erreur moyenne (MAPE de 5,1 %), contre 7,4 % pour la décomposition manuelle. Mais il bat à peine la méthode la plus simple, « comme l’an dernier » (5,4 %) : la série est surtout saisonnière et son niveau ne bouge plus depuis 2021. Nous avons présenté ce résultat tel quel plutôt que d’ajuster les modèles jusqu’à ce qu’ils gagnent.',
  imageAlts: {
    series:
      'Courbe de l’intérêt mensuel pour « Cadeau » sur Google de 2004 à 2026, sur une échelle de 0 à 100 : un pic chaque décembre, de plus en plus haut au fil des années.',
    forecast:
      'Deux graphiques superposés : la série observée, le modèle tendance fois saisonnalité qui la suit de près, et la prévision d’octobre 2026 à septembre 2027, avec un pic à environ 104 en décembre 2026. Le second graphique zoome sur la période depuis 2021.',
  },
}

export default text
