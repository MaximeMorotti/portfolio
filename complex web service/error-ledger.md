# Error Ledger — le Guide en production

L'**Error Ledger** est le registre des erreurs réelles du Guide, lues dans PostHog (spec [#17](https://github.com/MaximeMorotti/portfolio/issues/17)). Chaque ligne dit ce qui s'est passé, qui l'a subi et ce qu'on décide, avec la donnée qui justifie la décision. C'est un mot du cours Complex Web Services (C3), pas du site : il n'est pas dans `GLOSSARY.md`.

Règles :

- **Seulement des données réelles**, relevées dans le tableau de bord PostHog. Rien d'inventé ni d'estimé.
- Les erreurs sont classées **par Visites touchées, puis par taux** (événements d'erreur ÷ `guide_question`), jamais par nombre d'occurrences.
- Mes propres Visites (`owner = true`) sont exclues des chiffres ; si une erreur n'apparaît que chez moi, je l'écris.
- Les requêtes sans Visite (`guide-worker-no-visit`) comptent pour une seule source.
- **Décision** : `corriger` (avec le lien de la PR) ou `laisser` (avec la donnée qui dit pourquoi).

## Erreurs

| Date du relevé | Événement            | `reason` / Action                | Visites touchées | Taux           | Période et `version`                              | Décision et donnée                                                                                                                                                                                                                                                                                                                                                                                                     | PR                                                        |
| -------------- | -------------------- | -------------------------------- | ---------------- | -------------- | ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| 2026-12-23     | `guide_timeout`      | —                                | 2                | 2 / 45 (4,4 %) | 2026-12-22, `a0fc103` (7 Visites)                 | `corriger` : le Visiteur perdait sa question sans savoir pourquoi. Le panneau dit maintenant le délai dépassé, garde la question et propose le CV. La lenteur elle-même (14 à 23 s par réponse) reste à traiter                                                                                                                                                                                                        | [#28](https://github.com/MaximeMorotti/portfolio/pull/28) |
| 2026-12-23     | `guide_empty_answer` | —                                | 1                | 3 / 16 (19 %)  | 2026-12-23 07:26–07:38 UTC, `86d4cba` (1 Visite)  | `corriger` : 3 échecs dont 2 de suite sur une question qui demande de raisonner (data modelling dans OceENS). Cause non vérifiée : lire d'abord `finish_reason` du modèle                                                                                                                                                                                                                                              | [#30](https://github.com/MaximeMorotti/portfolio/pull/30) |
| 2026-12-23     | `guide_model_error`  | `Error: Workers AI sent no text` | 1                | 1 / 16 (6,3 %) | 2026-12-23, `86d4cba` (1 Visite)                  | `corriger` avec la réponse vide : même symptôme, compté sous un autre nom (voir Signaux trompeurs)                                                                                                                                                                                                                                                                                                                     | [#30](https://github.com/MaximeMorotti/portfolio/pull/30) |
| 2026-12-23     | `guide_timeout`      | —                                | 1                | 1 / 16 (6,3 %) | 2026-12-23, `86d4cba` (1 Visite)                  | `laisser` pour l'instant : une seule Visite depuis #28, trop peu pour comparer avec `a0fc103`                                                                                                                                                                                                                                                                                                                          | —                                                         |
| 2027-01-02     | `guide_resting`      | —                                | 1                | 3 / 19 (16 %)  | 2026-12-23 12:20–12:21 UTC, `86d4cba` (2 Visites) | `laisser` : le quota gratuit du jour était épuisé, limite acceptée dans #15 § 7 et § 8. Vu un seul jour, par une seule Visite, qui n'a eu aucune réponse à ses 3 questions. Ce jour-là (UTC), les Visiteurs n'avaient posé que 16 questions avant, soit 3 200 Neurons au plus dans le budget de #15 : ils n'expliquent pas seuls les 10 000 Neurons. Cause non vérifiée (la sonde `probe:guide` utilise le même quota) | —                                                         |

## Corrections suivies (C3.e)

Pour chaque erreur corrigée : la PR, son run du pipeline, la version promue, puis le taux de l'erreur par `version` avant et après la Promotion (capture du graphique PostHog).

### PR #28 : délai dépassé, réponse vide, Action `openCv` ([#27](https://github.com/MaximeMorotti/portfolio/issues/27))

- **PR** : [#28](https://github.com/MaximeMorotti/portfolio/pull/28), fusionnée le 2026-12-23. Chaque correction a un run rouge (tests d'abord) puis vert, listés en [commentaire sur #27](https://github.com/MaximeMorotti/portfolio/issues/27#issuecomment-7969578211).
- **Pipeline** : CI sur `main` [run 51273155592](https://github.com/MaximeMorotti/portfolio/actions/runs/51273155592) (Staging et test rapide), puis Promotion [run 51273411268](https://github.com/MaximeMorotti/portfolio/actions/runs/51273411268). Version promue : `86d4cba`.
- **Taux par `version`** (sans `owner = true`, relevé le 2026-12-23 à 07:46 UTC) :

  | `version` | Visites | Questions | `guide_timeout` | `guide_empty_answer`                    | `guide_model_error` |
  | --------- | ------- | --------- | --------------- | --------------------------------------- | ------------------- |
  | `a0fc103` | 7       | 45        | 2 / 45 (4,4 %)  | non compté (l'événement n'existait pas) | 0                   |
  | `86d4cba` | 1       | 16        | 1 / 16 (6,3 %)  | 3 / 16 (19 %)                           | 1 / 16 (6,3 %)      |

  Le correctif a rendu la réponse vide **visible** : sur `a0fc103`, elle n'apparaissait que par un rejeu à la main ; sur `86d4cba`, le Visiteur voit le message d'échec et PostHog la compte. Une seule Visite ne permet pas encore de comparer les taux d'une version à l'autre.

- **Second relevé** (sans `owner = true`, le 2027-01-02, requête HogQL sur les événements bruts) :

  | `version` | Visites | Questions | `guide_timeout` | `guide_empty_answer` | `guide_model_error` | `guide_resting` |
  | --------- | ------- | --------- | --------------- | -------------------- | ------------------- | --------------- |
  | `a0fc103` | 7       | 45        | 2 / 45 (4,4 %)  | non compté           | 0                   | 0               |
  | `86d4cba` | 2       | 19        | 1 / 19 (5,3 %)  | 3 / 19 (16 %)        | 1 / 19 (5,3 %)      | 3 / 19 (16 %)   |

  Aucune question depuis le 2026-12-23 à 12:21 UTC. La baisse des taux depuis le premier relevé (par exemple 3 / 16 puis 3 / 19) **n'est pas une amélioration** : les 3 questions ajoutées ont toutes reçu « quota épuisé », sans réponse du modèle. Le taux de `guide_timeout` n'a pas baissé entre `a0fc103` et `86d4cba`, et 2 Visites ne suffisent pas pour conclure.

- **Capture du graphique** (insight « Guide : taux d'erreur par version », 2027-01-02) : les barres à 0,158 sont les deux taux à 3 / 19, celles à 0,053 les deux taux à 1 / 19, et celle à 0,044 le `guide_timeout` de `a0fc103`.

  ![Taux d'erreur du Guide par version, sur 30 jours](taux-par-version-2027-01-02.png)

### PR #30 : réponse sans texte, 2 500 jetons de sortie ([#27](https://github.com/MaximeMorotti/portfolio/issues/27))

- **PR** : [#30](https://github.com/MaximeMorotti/portfolio/pull/30), fusionnée le 2027-01-02, promue en production avec `d8c6e82`.
- **Données après la Promotion** : aucune question au relevé du 2027-01-02. L'effet de ce correctif n'est donc pas encore mesuré.

## Signaux trompeurs (C3.f)

- **Deux onglets, deux Visites** (connu dès #15 § 9) : un même Visiteur avec deux onglets compte pour deux Visites. Garder l'identifiant dans `localStorage` l'éviterait, au prix de relier les visites d'une même personne dans le temps, ce que #17 refuse.
- **La question perdue pendant l'attente** (relevée le 2026-12-22, [#27](https://github.com/MaximeMorotti/portfolio/issues/27)) : un Visiteur a tapé sa vraie question (« can you show me Maxime's CV? ») pendant que le Guide répondait encore à la précédente, puis a appuyé sur Entrée. Le panneau l'a ignorée sans rien dire. Aucun événement n'est arrivé dans PostHog, car la question n'a jamais quitté la page : pour le Visiteur, le Guide « n'a pas répondu » ; pour les signaux, il ne s'est rien passé. Le correctif de #27 fait dire au panneau que le Guide répond encore et garde la question dans le champ. Il n'ajoute pas d'événement envoyé par la page (hors du périmètre de #27) : ce cas reste invisible dans PostHog.
- **La réponse vide** (relevée le 2026-12-22, [#27](https://github.com/MaximeMorotti/portfolio/issues/27), version `a0fc103`) : un Visiteur (`owner: false`) a posé 15 questions au Guide, de 20:55 à 21:08 UTC. Les 13 premières ont eu une réponse ; les deux dernières (« Tu peut me donner son lien vers le repo de ce projet », puis « Tu ne me répond plus ? ») n'ont rien affiché, ni réponse ni message d'échec. PostHog a les 15 `guide_question` de cette Visite et **aucun événement d'échec** : le tableau de bord dit 0 échec. Rejouée sur le Worker de production avec les 13 échanges précédents (en-tête `X-Guide-Owner`, donc hors du tableau de bord), la question a reçu **HTTP 200 avec `{"kind":"answer","text":""}`** au bout de 22,7 s ; sans historique, une vraie réponse au bout de 14 s. Le panneau affichait un paragraphe vide. Le correctif de #27 fait d'une réponse vide un échec : le Worker répond 502 (le panneau montre son message d'échec) et envoie `guide_empty_answer`. Les prochaines réponses vides iront dans le tableau ci-dessus. La cause (le budget de sortie qui baisse avec l'historique, le raisonnement du modèle) n'est pas vérifiée.
- **« Workers AI sent no text », une réponse vide sous un autre nom** (relevé le 2026-12-23, [#27](https://github.com/MaximeMorotti/portfolio/issues/27#issuecomment-7984343834), version `86d4cba`) : dans la Visite d'un ami de 07:26 à 07:38 UTC (`owner: false`, 16 questions), le Visiteur a vu quatre fois le même message d'échec. PostHog en compte trois en `guide_empty_answer` et un en `guide_model_error` avec `reason` = `Error: Workers AI sent no text`. Dans ce dernier cas, le modèle a renvoyé une réponse dont le texte n'est pas une chaîne (par exemple `null`), au lieu d'un texte vide. Pour le Visiteur, c'est le même échec. Pour le tableau de bord, il compte en erreur du modèle : le taux de réponses vides est sous-estimé (3 / 16 au lieu de 4 / 16), et celui des erreurs du modèle est gonflé.
