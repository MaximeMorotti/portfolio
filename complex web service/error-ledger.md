# Error Ledger — le Guide en production

L'**Error Ledger** est le registre des erreurs réelles du Guide, lues dans PostHog (spec [#17](https://github.com/MaximeMorotti/portfolio/issues/17)). Chaque ligne dit ce qui s'est passé, qui l'a subi et ce qu'on décide, avec la donnée qui justifie la décision. C'est un mot du cours Complex Web Services (C3), pas du site : il n'est pas dans `GLOSSARY.md`.

Règles :

- **Seulement des données réelles**, relevées dans le tableau de bord PostHog. Rien d'inventé ni d'estimé.
- Les erreurs sont classées **par Visites touchées, puis par taux** (événements d'erreur ÷ `guide_question`), jamais par nombre d'occurrences.
- Mes propres Visites (`owner = true`) sont exclues des chiffres ; si une erreur n'apparaît que chez moi, je l'écris.
- Les requêtes sans Visite (`guide-worker-no-visit`) comptent pour une seule source.
- **Décision** : `corriger` (avec le lien de la PR) ou `laisser` (avec la donnée qui dit pourquoi).

## Erreurs

| Date du relevé | Événement | `reason` / Action | Visites touchées | Taux | Période et `version` | Décision et donnée | PR  |
| -------------- | --------- | ----------------- | ---------------- | ---- | -------------------- | ------------------ | --- |

## Corrections suivies (C3.e)

Pour chaque erreur corrigée : la PR, son run du pipeline, la version promue, puis le taux de l'erreur par `version` avant et après la Promotion (capture du graphique PostHog).

## Signaux trompeurs (C3.f)

- **Deux onglets, deux Visites** (connu dès #15 § 9) : un même Visiteur avec deux onglets compte pour deux Visites. Garder l'identifiant dans `localStorage` l'éviterait, au prix de relier les visites d'une même personne dans le temps, ce que #17 refuse.
