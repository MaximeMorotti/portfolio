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
- **La question perdue pendant l'attente** (relevée le 2026-12-22, [#27](https://github.com/MaximeMorotti/portfolio/issues/27)) : un Visiteur a tapé sa vraie question (« can you show me Maxime's CV? ») pendant que le Guide répondait encore à la précédente, puis a appuyé sur Entrée. Le panneau l'a ignorée sans rien dire. Aucun événement n'est arrivé dans PostHog, car la question n'a jamais quitté la page : pour le Visiteur, le Guide « n'a pas répondu » ; pour les signaux, il ne s'est rien passé. Le correctif de #27 fait dire au panneau que le Guide répond encore et garde la question dans le champ. Il n'ajoute pas d'événement envoyé par la page (hors du périmètre de #27) : ce cas reste invisible dans PostHog.
