# Site CV de Maxime Morotti

Portfolio en ligne de Maxime Morotti : les informations du CV (expériences, formation, compétences, engagements) et des Projets vitrine présentés chacun sur une Fiche projet. Le site existe en anglais (par défaut) et en français, en thème clair et sombre.

## Stack

- [React](https://react.dev/) 19 et [TypeScript](https://www.typescriptlang.org/), construits avec [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/) 4 pour le style, [Motion](https://motion.dev/) pour les animations
- [React Router](https://reactrouter.com/) pour les pages, [react-pdf](https://github.com/wojtekmaj/react-pdf) pour l'aperçu du CV
- [Vitest](https://vitest.dev/) et Testing Library pour les tests
- Site statique publié sur [Cloudflare Workers](https://developers.cloudflare.com/workers/static-assets/) (`wrangler.jsonc`)

## Lancer le site en local

Prérequis : Node.js (version LTS) et npm.

```sh
npm install
npm run dev
```

## Commandes

| Commande                                  | Rôle                                                                  |
| ----------------------------------------- | --------------------------------------------------------------------- |
| `npm run dev`                             | Lance le site en local                                                |
| `npm run build`                           | Vérifie les types et construit le site dans `dist/`                   |
| `npm run preview`                         | Sert le site construit                                                |
| `npm test`                                | Lance les tests                                                       |
| `npm run typecheck`                       | Vérifie les types                                                     |
| `npm run lint`                            | Lance ESLint                                                          |
| `npm run format` / `npm run format:check` | Formate le code avec Prettier / vérifie le format                     |
| `npm run check:content`                   | Vérifie le contenu (entrée dans une seule langue, Information privée) |

Le hook pre-commit (Husky) lance `npm run check:content`. La CI GitHub (`.github/workflows/ci.yml`) vérifie les types, le lint, le format, les tests et le build à chaque push sur `main` et chaque pull request.

## Organisation

```
src/
  content/      tout le texte affiché, en FR et en EN
    locales/    textes communs (en.ts, fr.ts)
    projects/   un dossier par Projet vitrine
    cv/         les CV en PDF
  sections/     les composants de la page d'accueil et de la Fiche projet
  index.css     palette et polices (bloc @theme)
docs/adr/       décisions d'architecture
GLOSSARY.md     vocabulaire du projet
```

Les composants ne contiennent aucun texte : ils lisent les fichiers de `src/content/` ([ADR 0001](docs/adr/0001-contenu-separe-du-code.md)).

## Ajouter ou retirer un Projet vitrine

Chaque Projet vitrine est un dossier `src/content/projects/<id>/` qui contient :

- `project.ts` : les données communes aux deux langues (ordre, type, Compétences, stack, lien, images) ;
- `en.ts` et `fr.ts` : les textes ;
- les images de la Fiche projet.

Il n'y a pas de liste centrale : ajouter un dossier ajoute le projet, le supprimer le retire. Le type `ProjectData` de `src/content/projects.ts` décrit chaque champ.

## Documentation

- [`GLOSSARY.md`](GLOSSARY.md) : le vocabulaire (Projet vitrine, TP guidé, Compétence…).
- [`docs/adr/`](docs/adr/) : les décisions d'architecture et leur raison.
- Les spécifications sont dans les issues GitHub (label `ready-for-agent`).
- Le Design Document du Guide (en anglais, pour le cours Complex Web Services) est l'[issue #15](https://github.com/MaximeMorotti/portfolio/issues/15). La grille d'évaluation du cours est dans [`complex web service/compétence.md`](<complex web service/compétence.md>).
