# Site CV de Maxime Morotti

Avant de toucher au contenu ou à l'architecture, lis :

- [`GLOSSARY.md`](GLOSSARY.md) pour le vocabulaire (Projet vitrine, TP guidé, Référence…). Utilise ces termes partout : code, docs, commits.
- La spec dans les issues GitHub (`gh issue view 1` pour la Release 1 ; les specs portent le label `ready-for-agent`) pour les pages, la langue, le style, la stack et l'ajout ou le retrait d'un projet.
- [`docs/adr/`](docs/adr/) pour les décisions d'architecture et leur raison.

## Commandes

- `npm run dev` : lance le site en local.
- `npm test`, `npm run typecheck`, `npm run lint`, `npm run format` (ou `format:check`).
- `npm run check:content` : vérification du contenu (entrée dans une seule langue, Information privée). Lancée par le hook pre-commit (Husky). La liste locale des termes interdits se met dans `private-terms.local.txt` (un terme par ligne, `#` pour un commentaire), jamais versionnée. Le hook vérifie les fichiers du disque, pas seulement ce qui est indexé : indexe tes corrections avant de commiter.

## Style validé, à intégrer (issue #13)

`src/prototype/` contient le style validé par Maxime (accueil « Final » et Fiche projet). En développement, il remplace l'Accueil et la Fiche projet ; `?variant=actuel` montre le site de `src/sections/`. Les tests vérifient `src/sections/`.

Ce prototype ne respecte pas les règles ci-dessous : textes en dur, choix de mise en page codés en dur. La suite est de le réécrire dans `src/sections/` et `src/content/`, puis de supprimer `src/prototype/` et le branchement `useShowPrototype` de `src/App.tsx`. Le parcours, les choix de Maxime et la liste de ce qu'il reste à faire sont dans le dernier commentaire de l'issue #13.

C'est pourtant **la version finale du style**, celle que Maxime regarde : toute nouvelle fonction visible doit y être branchée tout de suite, pas seulement dans `src/sections/`. Écris la fonction comme un composant de `src/sections/` (textes dans `src/content/`, tests du seam 1), habille-la avec le style validé (liens bleus « sky » sans flèches, thème clair et sombre), puis utilise-la depuis `src/prototype/`.

## Règles

- Écris les docs, les commits et les échanges en français. Le code et ses identifiants sont en anglais.
- Mets tout texte affiché dans `src/content/`, en FR et en EN (ADR 0001). Les composants ne lisent que ces fichiers.
- Écris le contenu public à partir des CV et de `docs/ntico/` seulement. `emploi-copie/` contient des **Informations privées** : ne le lis pas pour écrire du contenu.
- Cite la **Référence** (le tuteur NTICO) une seule fois, dans l'Expérience NTICO.
- Maxime découvre TypeScript. Quand tu introduis une notion TS ou React nouvelle, explique-la en une ou deux phrases.
