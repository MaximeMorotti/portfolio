# Site CV de Maxime Morotti

Avant de toucher au contenu ou à l'architecture, lis :

- [`GLOSSARY.md`](GLOSSARY.md) pour le vocabulaire (Projet vitrine, TP guidé, Référence…). Utilise ces termes partout : code, docs, commits.
- La spec dans les issues GitHub (`gh issue view 1` pour la Release 1 ; les specs portent le label `ready-for-agent`) pour les pages, la langue, le style, la stack et l'ajout ou le retrait d'un projet.
- [`docs/adr/`](docs/adr/) pour les décisions d'architecture et leur raison.

## Commandes

- `npm run dev` : lance le site en local.
- `npm test`, `npm run typecheck`, `npm run lint`, `npm run format` (ou `format:check`).

## Règles

- Écris les docs, les commits et les échanges en français. Le code et ses identifiants sont en anglais.
- Mets tout texte affiché dans `src/content/`, en FR et en EN (ADR 0001). Les composants ne lisent que ces fichiers.
- Écris le contenu public à partir des CV et de `docs/ntico/` seulement. `emploi-copie/` contient des **Informations privées** : ne le lis pas pour écrire du contenu.
- Cite la **Référence** (le tuteur NTICO) une seule fois, dans l'Expérience NTICO.
- Maxime découvre TypeScript. Quand tu introduis une notion TS ou React nouvelle, explique-la en une ou deux phrases.
