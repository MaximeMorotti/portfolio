# 0004 — Vite construit le Worker du Guide (plugin `@cloudflare/vite-plugin` 1.x)

Date : 2026-12-14 · Statut : accepté

## Contexte

Le Guide (#16) tourne dans le Worker Cloudflare du site (`worker/`). Il lit le contenu par `getContent(language)` (`src/content/index.ts`), qui trouve les Projets vitrine avec `import.meta.glob` et importe la photo comme une adresse. Ce sont des fonctions de Vite : Wrangler, qui bundle un Worker avec esbuild, ne les connaît pas.

## Décision

`npm run build` construit le site **et** le Worker avec Vite, grâce au plugin officiel `@cloudflare/vite-plugin`, version **1.72.2, fixée** (comme Wrangler). Il sort `dist/client/` (le site) et `dist/portfolio/` (le Worker bundlé et sa configuration finale `wrangler.json`). Le job `deploy` envoie cette configuration (`wrangler versions upload --config dist/portfolio/wrangler.json`) : rien n'est reconstruit, le principe « un seul `dist/` par commit » de #19 tient.

- `wrangler.jsonc` reste la source de la configuration (route `/api/*` vers le Worker, binding `AI`).
- Les tests (`npm test`) n'utilisent pas le plugin : ils n'atteignent jamais un Worker ni un modèle.
- `npm run dev` lance le site et le Worker en local, sans binding distant (Workers AI n'a pas de version locale ; le Guide répond alors qu'il n'a pas pu répondre). `npm run dev:guide` utilise le vrai modèle, après `npx wrangler login`.

## Pourquoi

- Le Worker lit exactement le même contenu que la page, par la même entrée publique, sans copie ni étape de génération à maintenir.
- `npm run dev` sert aussi `/api/guide` : la page et le Worker s'essaient ensemble.

## Alternatives écartées

- **Plugin 2.x** : il ne lit plus `wrangler.jsonc` et demande un nouveau format (`cloudflare.config.ts`, paquet `cf`). Changer la configuration, la Promotion et le déploiement en même temps que le Guide rendrait la PR de #16 illisible. À revoir dans une PR à elle.
- **Générer un fichier JSON du contenu au build**, lu par le Worker : une étape de plus, et le contenu existerait en deux exemplaires.
- **Laisser Wrangler bundler `worker/`** : impossible sans réécrire `src/content` sans `import.meta.glob` (ajouter un projet redeviendrait une liste à tenir à jour, contraire à l'ADR 0001).
