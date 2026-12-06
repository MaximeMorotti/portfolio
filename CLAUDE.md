# Site CV de Maxime Morotti

Avant de toucher au contenu ou à l'architecture, lis :

- [`GLOSSARY.md`](GLOSSARY.md) pour le vocabulaire (Projet vitrine, TP guidé, Référence…). Utilise ces termes partout : code, docs, commits.
- La spec dans les issues GitHub (`gh issue view 1` pour la Release 1 ; les specs portent le label `ready-for-agent`) pour les pages, la langue, le style, la stack et l'ajout ou le retrait d'un projet.
- [`docs/adr/`](docs/adr/) pour les décisions d'architecture et leur raison.

## Commandes

- `npm run dev` : lance le site en local.
- `npm test`, `npm run typecheck`, `npm run lint`, `npm run format` (ou `format:check`).
- `npm run check:content` : vérification du contenu (entrée dans une seule langue, Information privée). Lancée par le hook pre-commit (Husky). La liste locale des termes interdits se met dans `private-terms.local.txt` (un terme par ligne, `#` pour un commentaire), jamais versionnée. Le hook vérifie les fichiers du disque, pas seulement ce qui est indexé : indexe tes corrections avant de commiter.

## Le style final vit dans `src/prototype/` (ADR 0003)

**Ce que Maxime voit avec `npm run dev`, c'est `src/prototype/`** : l'accueil « Final » et la Fiche projet, son style validé et définitif. Malgré son nom, ce dossier n'est ni un essai ni du code jetable : c'est le site. `src/sections/` est l'ancien habillage ; `?variant=actuel` l'affiche (« actuel » est un nom historique : ce n'est **pas** le site actuel).

Les tests (seam 1) affichent pourtant `src/sections/` : une fonction branchée seulement dans `src/sections/` passe les tests mais reste **invisible** pour Maxime. C'est l'erreur faite sur l'issue #12.

Pour toute fonction visible (bouton, section, lien, fenêtre…), dans le même travail :

1. Écris-la comme composant de `src/sections/`, textes dans `src/content/` en FR et EN, avec ses tests du seam 1.
2. Habille-la du style validé : liens bleus « sky » sans flèches (↗ ↓ →), thème clair et sombre (classes `dark:`), largeur à 80 % sur PC.
3. Branche-la dans `src/prototype/`, à la place de tout bouton ou lien factice (`href="#"`).
4. Vérifie dans `npm run dev` **sans** `?variant=actuel`, et dis à Maxime ce que tu n'as pas pu voir à l'écran.

Les issues écrites avant ce choix (#1, #13, #14) parlent de `src/sections/` : applique quand même ces quatre étapes.

Le dossier ne respecte pas encore toutes les règles ci-dessous (textes en dur dans `shared.tsx` et `FinalHome.tsx`, choix de mise en page codés en dur). La réécriture propre dans `src/sections/` et `src/content/`, puis la suppression de `src/prototype/` et de `useShowPrototype` dans `src/App.tsx`, sont l'objet de l'issue #13 (parcours et reste à faire dans ses derniers commentaires). D'ici là, n'ajoute pas de nouveau texte en dur : passe par `src/content/`.

## Règles

- Écris les docs, les commits et les échanges en français. Le code et ses identifiants sont en anglais.
- Mets tout texte affiché dans `src/content/`, en FR et en EN (ADR 0001). Les composants ne lisent que ces fichiers.
- Écris le contenu public à partir des CV et de `docs/ntico/` seulement. `emploi-copie/` contient des **Informations privées** : ne le lis pas pour écrire du contenu.
- Cite la **Référence** (le tuteur NTICO) une seule fois, dans l'Expérience NTICO.
- Maxime découvre TypeScript. Quand tu introduis une notion TS ou React nouvelle, explique-la en une ou deux phrases.
