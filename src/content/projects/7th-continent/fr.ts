import type { ProjectText } from '../../projects'

const text: ProjectText = {
  title: '7th Continent',
  summary:
    'Un pipeline d’images satellite Sentinel-2 qui repère et suit les déchets flottants rejetés par le fleuve Motagua dans le golfe du Honduras.',
  context:
    'Projet de cours de télédétection à l’EPF (septembre 2026). Le « 7e continent » de plastique du Pacifique ne se voit pas depuis Sentinel-2 : en plein océan, les microplastiques sont bien plus petits qu’un pixel. Nous avons donc regardé d’où vient ce plastique : les fleuves. Le Motagua, au Guatemala, rejette jusqu’à environ 20 000 tonnes de plastique par an dans le golfe du Honduras, où il forme après les fortes pluies des lignes de déchets flottants longues de plusieurs kilomètres.',
  role: 'En binôme avec Léopold Stiffel, contributeur principal. J’ai mis en place le notebook et l’accès aux données (paramètres, requêtes Sentinel Hub, masques des nuages, de la terre et des reflets du soleil) et la cartographie du panache de sédiments. Léopold a pris en charge la détection des déchets et leur séparation des sargasses. Nous avons fait ensemble la bibliographie, le suivi sur plusieurs dates, la validation et la démonstration.',
  result:
    'Un seul notebook Jupyter qui va des paramètres jusqu’à une carte interactive à calques : il cartographie le panache du fleuve, détecte la matière flottante (indice FDI, Biermann et al., 2020), sépare les déchets des sargasses, date leur première détection pendant la saison des pluies, mesure leur dérive, et compare les résultats au jeu de données annoté MARIDA.',
  imageAlts: {
    pipeline:
      'Schéma du pipeline : à partir des images Sentinel-2 de l’embouchure du Motagua, cinq étapes s’enchaînent. 1, le panache de sédiments (indice NDTI). 2, la matière flottante (indice FDI). 3, la séparation des déchets et des sargasses (FDI × NDVI). 4, le suivi sur la saison (première détection, dérive). 5, la validation avec le jeu annoté MARIDA. Le tout aboutit à une carte interactive à calques.',
  },
}

export default text
