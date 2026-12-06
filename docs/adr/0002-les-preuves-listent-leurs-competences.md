# 0002 — Ce sont les preuves qui listent leurs Compétences, pas l'inverse

Date : 2026-12-06 · Statut : accepté

## Contexte

Chaque Compétence est prouvée par des Projets vitrine, des Expériences et des TP guidés. La spec (#1) dit qu'« une Compétence référence des identifiants » de ses preuves, et aussi qu'un Projet vitrine porte sa stack en identifiants de Compétences : le même lien serait donc saisi deux fois, une fois de chaque côté.

## Décision

Le lien est saisi d'un seul côté : chaque Projet vitrine (`project.ts`), Expérience (`experiences.ts`) et TP guidé (`guidedLabs.ts`) liste les identifiants des Compétences qu'il prouve. Le catalogue des Compétences (`skills.ts`) ne donne que les groupes et l'ordre. Le site calcule l'autre sens (`proofsOf`) pour afficher les preuves d'une Compétence.

La vérification du contenu signale un identifiant de Compétence inconnu, d'où qu'il vienne (y compris d'un TP guidé), ainsi qu'une Expérience qui renvoie à une Fiche projet inexistante.

## Pourquoi

- Une seule saisie : la liste d'une Compétence et la stack d'un projet ne peuvent pas se contredire.
- Retirer un Projet vitrine, c'est toujours supprimer son dossier, sans aucune liste à mettre à jour ailleurs (story 55b).

## Alternatives écartées

- La Compétence liste ses preuves : supprimer un dossier de projet laisserait des références cassées dans le catalogue.
- Les deux côtés : double saisie, et deux listes à garder d'accord.
