# Feuille de route — Complex Web Services 2026

Project évalué : le **Guide**, le chatbot du portfolio (accepté par l'enseignant comme projet personnel).
Grille d'évaluation : [`compétence.md`](compétence.md). Mise à jour : 2026-12-11.

## Dates

- **4 janvier 2027 : Reading Day.** L'enseignant lit le dépôt et les issues tels qu'ils sont ce jour-là ; rien de ce qui est poussé après n'est lu.
- **8 janvier 2027 : Oral** de 9 minutes, avec un Twist (une contrainte qui change) auquel on répond à partir du nombre du Design Document.

## Ce qui est fait

- **C1 (design)** : le Design Document est publié, en anglais, dans l'[issue #15](https://github.com/MaximeMorotti/portfolio/issues/15). Le nombre : 0 €, au moins 50 questions par jour, donc **au plus 200 Neurons par question**.
- **Glossaire** à jour : Action du Guide, Question témoin, Visite.
- **Spec du Guide** publiée : [issue #16](https://github.com/MaximeMorotti/portfolio/issues/16), sous-issue de #15, label `ready-for-agent`, critère d'acceptation : au plus 200 Neurons par question.
- **Secrets GitHub** en place : `CLOUDFLARE_API_TOKEN` (jeton `github-actions-portfolio`, permission Workers Editor, expire le 2027-12-11) et `CLOUDFLARE_ACCOUNT_ID`.

## Ce qui reste, dans l'ordre

| #   | Étape                                                                                                                                                                                                                                                        | Qui                                 | Compétence       |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------- | ---------------- |
| 1   | Fusionner la branche `worktree-design-doc-guide` dans `main` (glossaire, README, grille, cette feuille de route)                                                                                                                                             | Claude ouvre la PR, Maxime fusionne | —                |
| 2   | Lancer `/to-spec` pour la **Spec C2** (le pipeline), publiée en sous-issue de #15                                                                                                                                                                            | Maxime lance, Claude rédige         | C2               |
| 3   | Implémenter la Spec C2 dans une PR : job `architecture` (dependency-cruiser, deux règles), job `build` (un seul `dist/` par commit), job `deploy` avec `needs` vers staging (URL de prévisualisation), test rapide, puis Promotion automatique en production | Claude                              | C2.a, C2.d, C2.e |
| 4   | Régler le ruleset de `main` : exiger une PR et les jobs `check` et `architecture` verts (une fois qu'ils ont tourné au moins une fois)                                                                                                                       | Maxime                              | C2.c             |
| 5   | Couper le déploiement automatique de Cloudflare (Workers & Pages → `portfolio` → Settings → Builds), une fois qu'un déploiement par la CI a réussi                                                                                                           | Maxime                              | C2.d             |
| 6   | Implémenter #16 avec `/tdd` : test d'abord, la PR est rouge et bloquée, puis verte                                                                                                                                                                           | Claude                              | C2.b, C2.c, C1.d |
| 7   | **C3** : une Spec PostHog (événements du Guide, identifiant de Visite), puis les erreurs réelles relevées dans l'Error Ledger                                                                                                                                | plus tard                           | C3               |
| 8   | Remplir l'**Evidence Plan** sur la plateforme avec les liens (#15, PR, runs, ruleset), **avant le 4 janvier**                                                                                                                                                | Maxime                              | C1, C2, C3       |

## Où se montre chaque compétence

**C1, dans l'issue #15**

- C1.a → § 1
- C1.b → § 2
- C1.c → § 4
- C1.d → § 5
- C1.e → § 7 et § 8

**C2**

- C2.a : le job `architecture` et le message qu'il affiche quand une règle est enfreinte.
- C2.b : la PR de #16, rouge puis verte.
- C2.c : le ruleset, et la même PR bloquée.
- C2.d : le workflow, où `deploy` attend les autres jobs et déploie un seul `dist/` par commit.
- C2.e : le log de Promotion, avec une version ignorée et une version prise.
- C2.f et C2.g : se montrent à l'Oral, à partir de #15 § 9.
  - C2.f : la justesse des réponses, vérifiée par le Jeu de Questions témoins.
  - C2.g : le coût d'un push, ou le retrait de Gemma 4.

**C3**

- Les signaux de production du Guide dans PostHog (quota épuisé, erreurs du modèle, Actions refusées), comptés par Visite.
- SonarCloud ne compte pas pour C3, qui demande des signaux de production et non une analyse du code. Il peut servir de job en plus pour C2.
