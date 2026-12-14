# Site CV de Maxime Morotti

Avant de toucher au contenu ou à l'architecture, lis :

- [`GLOSSARY.md`](GLOSSARY.md) pour le vocabulaire (Projet vitrine, TP guidé, Référence…). Utilise ces termes partout : code, docs, commits.
- La spec dans les issues GitHub (`gh issue view 1` pour la Release 1 ; les specs portent le label `ready-for-agent`) pour les pages, la langue, le style, la stack et l'ajout ou le retrait d'un projet.
- [`docs/adr/`](docs/adr/) pour les décisions d'architecture et leur raison.

## Commandes

- `npm run dev` : lance le site en local, avec le Worker du Guide sans modèle (ADR 0004). `npm run dev:guide` : avec le vrai modèle, après `npx wrangler login`.
- `npm run probe:guide` : le Jeu de Questions témoins sur le vrai modèle, à la main avant une Release (`CLOUDFLARE_ACCOUNT_ID` et `CLOUDFLARE_API_TOKEN` dans l'environnement, environ 2 000 Neurons).
- `npm test`, `npm run typecheck`, `npm run lint`, `npm run format` (ou `format:check`).
- `npm run check:content` : vérification du contenu (entrée dans une seule langue, Information privée). Lancée par le hook pre-commit (Husky). La liste locale des termes interdits se met dans `private-terms.local.txt` (un terme par ligne, `#` pour un commentaire), jamais versionnée. Le hook vérifie les fichiers du disque, pas seulement ce qui est indexé : indexe tes corrections avant de commiter.

## Le style

Le site n'a qu'un habillage : le style validé par Maxime le 2026-12-06 (issue #13), dans `src/sections/`. C'est ce que montre `npm run dev` et ce qu'affichent les tests. Il n'y a plus de prototype ni de `?variant=` (ADR 0003).

- Accueil : grand en-tête (nom sur deux lignes, photo, CV), bandeau gris de chiffres clés (`highlights` dans les fichiers de langue), colonne fixe à gauche sur PC, sections dans l'ordre À propos, Expériences, Formation, Compétences, Projets, Engagements.
- Fiche projet : titre, bandeau gris, une ligne par partie ; `imagesBeside` dans `project.ts` met les images à droite du texte.
- Toute fonction visible suit ce style : liens bleus (`link-*`) sans flèches (↗ ↓ →), thème clair et sombre (classes `dark:`), largeur à 80 % sur PC.
- Les animations passent par `src/sections/Motion.tsx` (Motion) ou par des classes `motion-safe:` : quand le système demande moins d'animations, il ne reste que des fondus. Tout contrôle se nomme (test « names every button, link and image ») et se voit au clavier ; tout texte garde un contraste d'au moins 4,5:1 dans les deux thèmes.
- La palette et les polices sont définies une seule fois, dans le bloc `@theme` de `src/index.css` : les composants emploient `brand-*` (bleu-vert du CV), `link-*` et `night`, jamais `teal-`, `sky-` ni une couleur en hexadécimal. Vérifie-la dans `npm run dev` et dis à Maxime ce que tu n'as pas pu voir à l'écran.

## Règles

- Écris les docs, les commits et les échanges en français. Le code et ses identifiants sont en anglais. Exception : le Design Document du Guide (issue #15, seule source) et ses sous-issues sont en anglais, comme le cours Complex Web Services qui les évalue.
- Mets tout texte affiché dans `src/content/`, en FR et en EN (ADR 0001). Les composants ne lisent que ces fichiers.
- Écris le contenu public à partir des CV et de `docs/ntico/` seulement. `emploi-copie/` contient des **Informations privées** : ne le lis pas pour écrire du contenu.
- Cite la **Référence** (le tuteur NTICO) une seule fois, dans l'Expérience NTICO.
- Maxime découvre TypeScript. Quand tu introduis une notion TS ou React nouvelle, explique-la en une ou deux phrases.
