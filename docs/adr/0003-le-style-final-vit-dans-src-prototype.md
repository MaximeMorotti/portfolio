# 0003 — Le style final vit dans `src/prototype/` jusqu'à sa réécriture

Date : 2026-12-06 · Statut : remplacé le 2026-12-06

> **Remplacé** : le même jour, Maxime a demandé de supprimer l'ancien habillage. Le style validé a été réécrit dans `src/sections/` (textes dans `src/content/`), `src/prototype/` et `?variant=` ont été supprimés. Il n'y a plus qu'un habillage, celui que montrent `npm run dev` et les tests. Cette décision reste pour l'historique.

## Contexte

Le style du site a été choisi avec des prototypes, puis validé par Maxime (accueil « Final » et Fiche projet, issue #13). Ce code a été fusionné dans `main` sous `src/prototype/` : en développement, il remplace l'Accueil et la Fiche projet de `src/sections/`. Les tests, eux, affichent `src/sections/`.

Sur l'issue #12 (pied de page et CV), la fonction a été écrite seulement dans `src/sections/`, à cause d'une consigne qui interdisait d'ajouter des fonctions au prototype. Les tests passaient, mais Maxime ne voyait rien : pour lui, le « prototype » est le site.

## Décision

`src/prototype/` est la version finale du style, celle que Maxime relit. Toute fonction visible est écrite comme composant de `src/sections/` (textes dans `src/content/`, tests du seam 1), habillée du style validé, puis branchée dans `src/prototype/` dans le même travail. La marche à suivre est dans `CLAUDE.md`.

La réécriture complète du style dans `src/sections/`, puis la suppression de `src/prototype/`, restent prévues (issue #13).

## Pourquoi

- Une fonction qui n'apparaît pas dans ce que Maxime regarde n'existe pas pour lui.
- Écrire le composant dans `src/sections/` le garde testé et prêt pour la réécriture : rien n'est fait deux fois.

## Alternatives écartées

- Ne rien ajouter au prototype avant la réécriture : le site que Maxime relit reste incomplet, et les fonctions livrées sont invisibles (cas de #12).
- Écrire la fonction directement dans `src/prototype/` : elle ne serait pas testée et contiendrait des textes en dur.
