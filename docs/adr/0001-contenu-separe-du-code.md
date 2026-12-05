# 0001 — Le contenu du site vit dans des fichiers de données par langue, séparés du code

Date : 2026-12-05 · Statut : accepté

## Contexte

Le site est bilingue (FR/EN, anglais par défaut) et doit évoluer sur le long terme (nouveaux projets, CV mis à jour). Un Guide (chatbot) viendra plus tard et devra répondre sur Maxime sans contredire le site.

## Décision

Site React (Vite + TypeScript) statique. Tout le contenu (expériences, Projets vitrine, compétences, formation, engagements) est rangé dans des fichiers de données, un jeu par langue. Les composants ne contiennent pas de texte en dur, en dehors des libellés d'interface (qui sont eux aussi traduits).

## Pourquoi

- Une seule source de vérité : le Guide lira les mêmes fichiers que le site, donc il ne pourra pas inventer ni contredire.
- Traduire, corriger une date ou ajouter un projet se fait sans toucher au code.

## Alternatives écartées

- Texte en dur dans les composants : plus rapide au début, mais la traduction et le Guide deviendraient une double saisie.
- CMS headless : un service externe de plus, ce qui est trop pour un portfolio personnel.
