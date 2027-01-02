# À faire — Complex Web Services 2026

Projet évalué : le **Guide**, le chatbot du portfolio (accepté par l'enseignant comme projet personnel).
Grille d'évaluation : [`compétence.md`](compétence.md). Mise à jour : 2027-01-02.

## Dates

- **4 janvier 2027 : Reading Day.** L'enseignant lit le dépôt et les issues tels qu'ils sont ce jour-là ; rien de ce qui est poussé après n'est lu.
- **8 janvier 2027 : Oral** de 9 minutes, avec un Twist (une contrainte qui change) auquel on répond à partir du nombre du Design Document.

## Fait

- [x] **C1 (design)** : Design Document publié, en anglais, dans l'[issue #15](https://github.com/MaximeMorotti/portfolio/issues/15). Le nombre : 0 €, au moins 50 questions par jour, donc **au plus 200 Neurons par question**.
- [x] **Glossaire** à jour : Action du Guide, Question témoin, Visite.
- [x] **Spec du Guide** publiée : [issue #16](https://github.com/MaximeMorotti/portfolio/issues/16), sous-issue de #15, label `ready-for-agent`, critère d'acceptation : au plus 200 Neurons par question.
- [x] **Spec C3** publiée : [issue #17](https://github.com/MaximeMorotti/portfolio/issues/17), sous-issue de #15, label `ready-for-agent`, critère d'acceptation : chaque échec du Guide arrive dans PostHog avec la Visite qu'il a touchée. #16 renvoie maintenant l'Action refusée (`refusedAction`) ; #15 § 9 pointe vers #17 et § 10 ajoute le délai de 30 s à vérifier.
- [x] **Secrets GitHub** en place : `CLOUDFLARE_API_TOKEN` (jeton `github-actions-portfolio`, permission Workers Editor, **expire le 2027-12-11**) et `CLOUDFLARE_ACCOUNT_ID`.

## À faire, dans l'ordre

- [x] **1. Fusionner** ([PR #18](https://github.com/MaximeMorotti/portfolio/pull/18)) la branche `worktree-design-doc-guide` dans `main` (glossaire, README, grille, cette liste).
      Qui : Claude ouvre la PR, **moi** je fusionne.
- [x] **2. Lancer `/to-spec`** pour la **Spec C2** (le pipeline), publiée en sous-issue de #15 : [issue #19](https://github.com/MaximeMorotti/portfolio/issues/19). Le job `build` doit exposer le SHA du commit au Worker : c'est la propriété `version` de #17.
      Qui : **moi** je lance, Claude rédige. Compétence : C2.
- [x] **3. Implémenter la Spec C2** ([#19](https://github.com/MaximeMorotti/portfolio/issues/19)) dans une PR : job `architecture` (dependency-cruiser, deux règles), job `build` (un seul `dist/` par commit), job `deploy` avec `needs` vers staging (URL de prévisualisation), test rapide, puis Promotion automatique en production.
      Qui : Claude. Compétences : C2.a, C2.d, C2.e.
      Fait : [PR #20](https://github.com/MaximeMorotti/portfolio/pull/20) fusionnée le 2026-12-13. Premier run sur `main` (run #10) : `deploy` vert (Staging et test rapide), puis la Promotion a passé la version `c262bd96` à 100 % ; `version.json` en production donne bien `9c24313`. #19 fermée après l'étape 5.
- [x] **3a. Rendre la PR #20 toute verte** ([spec corrective #21](https://github.com/MaximeMorotti/portfolio/issues/21)) : installation sans scripts, Wrangler lancé sans `PATH`, logs du test rapide sur une ligne, tests déclarés à SonarCloud.
      Qui : Claude pousse le code sur `c2-pipeline` ; **moi** : couper dans Cloudflare les builds des branches autres que `main` (Settings → Build), et marquer « Accepté » dans SonarCloud le problème « `await` dans une boucle » de `scripts/smoke.ts` (les tentatives s'attendent l'une l'autre, c'est voulu). Fait le 2026-12-13 : PR #20 verte (Quality Gate SonarCloud passé), builds des branches coupés dans Cloudflare, problème de boucle accepté dans SonarCloud ; #21 fermée par la fusion. Wrangler marche sans ses scripts d'installation (run #10 sur `main`). Reste ouvert, hors #21 : le Quality Gate de SonarCloud sur `main` (7,7 % de duplication, fiabilité B), déjà rouge avant la PR #20.
- [x] **3b. Montrer une version sautée** (preuve C2.e) : un commit jetable sur `main` qui fait échouer le test rapide (par exemple un SHA attendu faux), puis son retour arrière ; le log de la Promotion montre un run sauté et un run pris.
      Qui : Claude prépare, **moi** je pousse. Compétence : C2.e.
      Fait le 2026-12-14 : le commit jetable `4ef443c` a fait échouer `deploy` ([run CI](https://github.com/MaximeMorotti/portfolio/actions/runs/49106090335)), et le [log de la Promotion](https://github.com/MaximeMorotti/portfolio/actions/runs/49106235962) dit « Skipped run #14 (4ef443c): deploy failed », puis « Took run #13 (c4dd3a2) ». Après le retour arrière `698ea1e`, le [run CI #15](https://github.com/MaximeMorotti/portfolio/actions/runs/49234941206) est vert, et le [log de la Promotion](https://github.com/MaximeMorotti/portfolio/actions/runs/49235104001) dit « Took run #15 (91e0f86): promoting version a4f79d6f… to 100 % ».
- [x] **3c. Montrer l'Architecture Check rouge puis vert** : une PR avec un vrai import interdit, puis sans. Lien dans l'Evidence Plan.
      Qui : Claude. Compétences : C2.a, C2.b.
      Fait le 2026-12-22 : [PR #25](https://github.com/MaximeMorotti/portfolio/pull/25). La limite de 1 000 caractères d'une question était écrite deux fois (page et Worker). Premier commit `bdbe5f7` : le panneau l'importe depuis `worker/`, et le [run rouge](https://github.com/MaximeMorotti/portfolio/actions/runs/51104519250) montre le job `architecture` seul en échec, avec le message « error allowed-dependencies/page: src/sections/Guide.tsx → worker/index.ts — The page (src) must never import the Worker… » ; `check` et `build` restent verts, `deploy` est sauté, et la PR est bloquée par le ruleset. Second commit `1cacf75` : la limite passe dans `src/content/guide.ts`, et le [run vert](https://github.com/MaximeMorotti/portfolio/actions/runs/51105161932) passe. Fusionnée le 2026-12-22 par Claude, avec mon accord.
- [x] **4. Régler le ruleset de `main`** : exiger une PR et les jobs `check` et `architecture` verts (une fois qu'ils ont tourné au moins une fois).
      Qui : **moi**. Compétence : C2.c.
      Fait le 2026-12-14 : le [ruleset « Protection de main »](https://github.com/MaximeMorotti/portfolio/rules/28923057) exige une PR et les jobs `check`, `architecture` et `build` de GitHub Actions verts, interdit la suppression et le force-push, sans contournement possible. Il était en place avant le [run rouge](https://github.com/MaximeMorotti/portfolio/actions/runs/49241680643) de la [PR #23](https://github.com/MaximeMorotti/portfolio/pull/23) (#16).
- [x] **5. Couper le déploiement automatique de Cloudflare** (Workers & Pages → `portfolio` → Settings → Builds), une fois qu'un déploiement par la CI a réussi.
      Qui : **moi**. Compétence : C2.d.
      Fait le 2026-12-13 : « Disable builds » activé pour `main`, et « Builds for Preview branches » coupé pour les autres branches. Seul le pipeline met le site en ligne ; [#19](https://github.com/MaximeMorotti/portfolio/issues/19) fermée.
- [x] **6. Implémenter #16 avec `/tdd`** : test d'abord, la PR est rouge et bloquée, puis verte.
      Qui : Claude. Compétences : C2.b, C2.c, C1.d.
      Le Worker vit dans `worker/` (c'est là que l'Architecture Check l'attend). Le job `build` doit aussi y construire le Worker avec le SHA en constante (`wrangler deploy --dry-run --outdir … --define`), pour que `version` de #17 soit rempli.
      Fait le 2026-12-14 : [PR #23](https://github.com/MaximeMorotti/portfolio/pull/23), rouge au premier commit (`2ec92e4`, job `check`), puis verte, fusionnée. Après la revue : bouton « ? » des règles du Guide (1 000 caractères au plus, environ 50 questions par jour, ne pas changer de page pendant une Action), message « Quota atteint » avec lien vers le contact, et le Worker garde les 50 derniers échanges au lieu de refuser la 51e question. Reste à vérifier : la sonde sur le vrai modèle (`npm run probe:guide`).
- [ ] **7. C3, les signaux du Guide dans PostHog** ([#17](https://github.com/MaximeMorotti/portfolio/issues/17)). C3 ne se montre **qu'à travers le Guide en production** : il faut qu'il soit en ligne vers le **20 décembre** pour avoir de vraies données avant le 4 janvier. Ordre retenu : pipeline (2 à 5), puis #16 (6), puis #17 dans une PR à elle, pour que la PR de #16 reste lisible comme preuve de C2.b.
  - [x] **7a. Créer le projet PostHog** (région EU) et mettre sa clé dans les secrets du Worker (`wrangler secret put`), jamais dans le dépôt. Poser `localStorage.guideOwner = '1'` sur mes navigateurs, pour que mes questions soient filtrées.
        Qui : **moi**, avec Claude (Claude in Chrome).
        Fait le 2026-12-22 : projet PostHog `portfolio-guide` (n° 413076, EU Cloud, IP anonymisées). Sa clé est le secret `POSTHOG_KEY` du Worker `portfolio` (`wrangler secret list` le montre), passée par le presse-papiers, jamais écrite dans le dépôt. `guideOwner = '1'` posé dans Chrome sur https://portfolio.maxime-morotti.workers.dev ; reste à le poser sur mes autres navigateurs (autres profils, téléphone). En 7b, le Worker lit la clé sous le nom `POSTHOG_KEY`.
  - [x] **7b. Implémenter #17 avec `/tdd`**, dans une PR après celle de #16 : la fonction `signalsFor(visit, outcome)` testée, l'en-tête `X-Guide-Visit`, le nom fixe `guide-worker-no-visit` pour une requête sans Visite, le délai de 30 s, la ligne d'information sous le Guide.
        Qui : Claude. Compétence : C3.b.
        Fait le 2026-12-22 : [PR #26](https://github.com/MaximeMorotti/portfolio/pull/26) fusionnée (`a0fc103`), Staging puis Promotion verts. Ligne d'information vue dans `npm run dev`, en FR et en EN, contraste ≥ 7:1 dans les deux thèmes. Preuve de l'envoi (non testé directement) : une question posée en production a donné un `guide_question` dans PostHog `portfolio-guide`, avec `owner: true`, `version: a0fc103…`, `language: en`, sans le texte de la question. L'événement arrive environ deux minutes après la question. L'issue #17 reste ouverte pour le tableau de bord (7c).
  - [x] **7c. Construire le tableau de bord PostHog** à la main, dès que les premiers événements arrivent : par type d'erreur, les Visites touchées et le taux par jour, sans `owner` ; puis le même taux par `version`.
        Qui : **moi**, avec Claude (Claude in Chrome), en suivant #17. Compétences : C3.a, C3.c.
        Fait le 2026-12-22 : dashboard [« Guide : erreurs en production (C3) »](https://eu.posthog.com/project/413076/dashboard/1238485), trois insights, tous filtrés par `owner` ≠ `true`, sur 30 jours : 1. [Visites touchées par erreur, par jour](https://eu.posthog.com/project/413076/insights/j3z4vETi) : visiteurs uniques (`distinct_id` = Visite) de `guide_resting`, `guide_model_error`, `guide_timeout` et `guide_action_refused` ; 2. [Taux d'erreur par jour](https://eu.posthog.com/project/413076/insights/zB14a0ge) : chaque événement d'erreur ÷ `guide_question` (formules `B/A` à `E/A`) ; 3. [Taux d'erreur par version](https://eu.posthog.com/project/413076/insights/nWusNBrw) : les mêmes formules sur la période, en barres, découpées par `version` (SHA du commit).
        Vérifié avec une requête HogQL sur les événements bruts : le filtre retire bien les Visites `owner: true`. Les tuiles du dashboard gardent leur résultat en cache : cliquer sur « Refresh » avant de lire (ou de montrer à l'Oral).
  - [x] **7d. Faire tourner le Guide en production** et relever chaque erreur réelle dans l'[Error Ledger](error-ledger.md). Aucune donnée inventée.
        Qui : **moi**, Claude aide à lire PostHog. Compétences : C3.a, C3.c, C3.d.
        En cours depuis le 2026-12-22 : chaque erreur trouvée et chaque correctif vont en commentaire sur l'[issue #27](https://github.com/MaximeMorotti/portfolio/issues/27) (spec de 7e, sous-issue de #15), qui reste ouverte après le premier correctif pour garder 7d et 7e au même endroit. Premiers relevés : `guide_timeout` (2 Visites sur 3), question perdue en silence pendant l'attente (invisible pour PostHog), pas d'Action pour ouvrir l'aperçu du CV. Collecte jusqu'au 2026-12-25, puis implémentation.
  - [x] **7e. Corriger une erreur** relevée dans le Ledger : une PR qui passe par le pipeline (test rouge puis vert), la Promotion, puis le taux de l'erreur par `version` dans PostHog. Le lien vers la PR et une capture du graphique vont dans le Ledger.
        Qui : Claude corrige, **moi** je vérifie PostHog. Compétence : C3.e.
        Fait le 2026-12-23 : [PR #28](https://github.com/MaximeMorotti/portfolio/pull/28), trois corrections (Action `openCv`, délai dépassé, réponse vide → `guide_empty_answer`), chacune rouge puis verte dans la CI (runs listés en commentaire sur #27). Sonde sur le vrai modèle : 18/22 puis 20/22, la question sur le CV passe. Reste : ajouter `guide_empty_answer` aux trois insights, puis le taux par `version` et sa capture dans le Ledger.
- [x] **8. Remplir l'Evidence Plan** sur la plateforme avec les liens (#15, PR, runs, ruleset), **avant le 4 janvier**.
      Qui : **moi**. Compétences : C1, C2, C3.
      Fait le 2027-01-02 : Self-assessments envoyées et Evidence Plans confirmés pour C1, C2 et C3, avec ce dépôt comme Evidence Project. Copie : [`evidence-plan.md`](evidence-plan.md). C2.g est à « I understand » (ni coût d'un push chiffré, ni mise à niveau passée dans le pipeline).

## Avant l'Oral (8 janvier)

- [ ] Préparer la réponse au Twist à partir du nombre de #15 (200 Neurons par question).
- [ ] Préparer C2.f (justesse des réponses, vérifiée par le Jeu de Questions témoins) et C2.g (coût d'un push, ou retrait de Gemma 4), à partir de #15 § 9.

## Où se montre chaque compétence

**C1, dans l'issue #15**

- C1.a → § 1
- C1.b → § 2
- C1.c → § 4
- C1.d → § 5
- C1.e → § 7 et § 8

**C2**

- C2.a : le job `architecture` et le message qu'il affiche quand une règle est enfreinte. Preuve : le [run rouge](https://github.com/MaximeMorotti/portfolio/actions/runs/51104519250) puis le [run vert](https://github.com/MaximeMorotti/portfolio/actions/runs/51105161932) de la PR #25 (étape 3c).
- C2.b : la PR de #16, rouge puis verte.
- C2.c : le ruleset, et la même PR bloquée.
- C2.d : le workflow, où `deploy` attend les autres jobs et déploie un seul `dist/` par commit.
- C2.e : le log de Promotion, avec une version ignorée et une version prise.
- C2.f et C2.g : se montrent à l'Oral, à partir de #15 § 9.

État de C2 au 2026-12-22 : tout ce qui se montre dans le dépôt est fait (C2.a à C2.e, avec les liens ci-dessus). Les liens sont dans l'Evidence Plan (étape 8, faite le 2027-01-02). Il reste à préparer C2.f et C2.g pour l'Oral.

**C3**

- C3.a : à l'Oral, dans PostHog. Pourquoi lire l'erreur dans la production : « Action refusée » ou `resting` ne se devinent pas en lisant le code, ils dépendent des vraies questions et du vrai quota.
- C3.b : dans le dépôt, `signalsFor` et ses tests : l'identifiant de Visite lu dans chaque requête (`X-Guide-Visit`), et le nom fixe `guide-worker-no-visit` sous lequel partent les requêtes sans Visite. La sonde `probe:guide` appelle le modèle directement et n'envoie rien.
- C3.c : à l'Oral, dans PostHog. Les erreurs classées par Visites touchées, puis par taux (erreurs ÷ questions), et non par nombre d'occurrences.
- C3.d : à l'Oral, avec l'Error Ledger. L'erreur laissée pour plus tard (par exemple `resting` : #15 § 8 l'accepte, la donnée dit combien de jours c'est arrivé).
- C3.e : dans le dépôt, la PR de 7e et son run, puis dans PostHog le taux de l'erreur par `version`, avant et après la Promotion.
- C3.f : à l'Oral. Le signal trompeur déjà connu (#15 § 9) : un Visiteur avec deux onglets compte pour deux Visites, et le changement de code qui l'éviterait (garder l'identifiant dans `localStorage`, au prix d'un suivi entre deux visites). Un autre peut apparaître dans le Ledger.
- SonarCloud ne compte pas pour C3, qui demande des signaux de production et non une analyse du code. Il peut servir de job en plus pour C2.
