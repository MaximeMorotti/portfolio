# Design doc — Le Guide (chatbot du site)

Date : 2026-12-11 · Statut : proposé, à valider par Maxime · Auteur : Maxime Morotti

Le **Guide** est le chatbot du site (voir `GLOSSARY.md`). Il aide le Visiteur à s'orienter et répond à des questions simples sur Maxime, dans la langue du Visiteur, à partir du contenu du site seulement. Ce document fixe d'abord **le nombre** qui contraint sa conception, puis la conception que ce nombre décide.

## 1. Le nombre avant la conception

> **Le Guide coûte 0 € par mois et répond à au moins 50 questions par jour.**
> Donc : **une question consomme au plus 200 Neurons** du quota gratuit de Workers AI (10 000 Neurons par jour).

Pourquoi un nombre d'abord : sans lui, « un chatbot gratuit » ne décide rien. On pourrait choisir n'importe quel modèle, envoyer tout l'historique de la conversation, garder des résumés… Avec « ≤ 200 Neurons par question », chaque choix se vérifie par un calcul : le modèle, la taille du contexte, la longueur des réponses, la mémoire de conversation. Si le nombre change, on refait le calcul et on sait exactement ce qui bouge (voir § 3).

## 2. D'où vient le nombre

Une hypothèse écrite, plus des faits mesurés.

**Hypothèses**

- H1. Budget : 0 €. Maxime est étudiant, le Guide n'est pas une fonction payante.
- H2. Trafic : environ 10 Visiteurs par jour ; 1 sur 5 pose environ 2 questions, soit **≈ 4 questions par jour**. On veut tenir un pic **×10** (un lien partagé, un jour de candidatures) : **50 questions par jour**.
- H3. Un token vaut environ 4 caractères (anglais ; le français en demande un peu plus, d'où la marge prise plus bas).
- H4. Une réponse fait au plus 400 tokens (quelques phrases et des liens vers les sections).

**Faits**

- F1. Le site est déjà sur Cloudflare Workers, « site statique, sans backend » : `wrangler.jsonc:1`. Le Guide peut donc tourner dans ce même Worker, sans nouveau service ni clé d'API.
- F2. Le contenu du site est assemblé **par langue** : `assembleContent(language)` dans `src/content/index.ts:49`, exposé par `getContent(language)` à la ligne 68. Le Guide n'envoie que la langue du Visiteur, jamais les deux.
- F3. Taille du contenu d'une langue (fichiers sources de `src/content/`, commentaires et syntaxe compris, donc une borne haute) : **32 219 octets en anglais, 34 120 en français**. Soit, avec H3, **≈ 8 500 tokens**. On arrondit à **10 000 tokens** de contexte, prompt système et question compris.
- F4. Workers AI (page de tarifs Cloudflare, modifiée le 2026-12-09) : **10 000 Neurons gratuits par jour**, remis à zéro à 00:00 UTC, sur le plan gratuit comme sur le plan payant. Sur le plan gratuit il n'y a pas de dépassement facturé : une fois le quota épuisé, les appels **échouent par une erreur**.
- F5. Prix en Neurons par million de tokens (même page) :

  | Modèle | Entrée | Sortie |
  |---|---|---|
  | `@cf/google/gemma-4-26b-a4b-it` | 9 091 | 27 273 |
  | `@cf/google/gemma-3-12b-it` | 31 371 | 50 560 |
  | `@cf/meta/llama-3.2-3b-instruct` | 4 625 | 30 475 |

**Calcul**

- Budget par question : 10 000 Neurons ÷ 50 questions = **200 Neurons**.
- Avec Gemma 4 : 10 000 tokens × 9 091 / 10⁶ = 91 Neurons en entrée, plus 400 × 27 273 / 10⁶ = 11 Neurons en sortie : **≈ 102 Neurons par question**, soit **≈ 98 questions par jour**. Ça tient, avec une marge ×2.
- Avec Gemma 3 12B : 314 + 20 = **≈ 334 Neurons** : seulement ≈ 30 questions par jour. Ça ne tient pas.
- L'entrée maximale qui respecte le nombre avec Gemma 4 : (200 − 11) ÷ 9 091 × 10⁶ ≈ **20 000 tokens**. C'est le plafond de prompt que le code fera respecter.

## 3. Ce que le nombre décide

| Choix | Décidé par le nombre | Si le nombre changeait |
|---|---|---|
| Fournisseur : **Workers AI**, dans le Worker existant | 0 € (H1) + quota gratuit quotidien (F4) + pas de nouveau service (F1) | Avec un budget payant, un modèle plus fort deviendrait possible |
| Modèle : **Gemma 4 26B** plutôt que Gemma 3 12B | 102 contre 334 Neurons par question (§ 2) | À 25 questions par jour, Gemma 3 suffirait |
| Contexte : **le contenu d'une seule langue**, en entier, sans recherche vectorielle (RAG) | 10 000 tokens tiennent sous le plafond de 20 000 (F2, F3) | Si le contenu dépassait 20 000 tokens, il faudrait choisir des extraits (RAG) |
| Réponse limitée à **400 tokens** (`max_tokens`) | Fixe la part de sortie à 11 Neurons (H4) | Des réponses plus longues réduisent le nombre de questions par jour |
| Historique de conversation : **gardé tant que le prompt reste sous 20 000 tokens**, puis on retire les plus anciens échanges | Le plafond d'entrée (§ 2) | — |
| Quota épuisé : **message « Le Guide se repose »** et liens vers les sections, jamais une erreur brute | F4 : le plan gratuit échoue au lieu de facturer | — |

## 4. Le seam qui porte le nombre

Un **seam** est une frontière dans le code où l'on peut changer le comportement sans modifier l'appelant, en passant une autre implémentation.

```
navigateur ──POST /api/guide──▶ Worker ──▶ guide.ask(question, history, language)
                                                │
                                                ├─ buildPrompt(...)   ← plafond 20 000 tokens
                                                └─ model.complete(...) ← interface GuideModel
                                                       ├─ WorkersAiModel (env.AI.run, en production)
                                                       └─ FakeModel      (dans les tests)
```

- **Le module `guide`** (dans `worker/guide.ts`) a une seule fonction publique : `ask(question, history, language)`. Elle renvoie soit `{ kind: 'answer', text }`, soit `{ kind: 'resting' }`. Les constantes du § 2 (`MAX_INPUT_TOKENS = 20_000`, `MAX_OUTPUT_TOKENS = 400`) et le calcul qui les justifie vivent **dans ce fichier et nulle part ailleurs**.
- **L'interface `GuideModel`** (`complete(prompt, maxOutputTokens)`) sépare le Guide du fournisseur. `createGuide({ model, content })` la reçoit en paramètre : en production `WorkersAiModel`, dans les tests un faux.

**Ce seam se justifie par la localité.** Le nombre (200 Neurons par question) et tout ce qui en découle sont au même endroit. Si Cloudflare change ses prix, si on change de modèle ou de budget, on modifie un seul fichier, et le test du § 5 dit tout de suite si le nombre tient encore. Le reste du site (statique) n'en sait rien.

## 5. Le test qui prouve le nombre

Le test passe par l'interface du module (`ask`), avec un faux modèle passé à `createGuide`. Il ne regarde pas les fonctions internes.

- **Le prompt ne dépasse jamais le plafond** : un `FakeModel` enregistre chaque prompt reçu. On pose une question avec un historique très long (50 échanges) dans chaque langue. On vérifie que le prompt envoyé fait au plus `MAX_INPUT_TOKENS × 4` caractères, que `maxOutputTokens` vaut 400, et que la question la plus récente est bien dans le prompt.
- **Le coût par question reste sous 200 Neurons** : à partir du prompt réellement envoyé et des prix de F5, on calcule le coût au pire et on vérifie qu'il est d'au plus 200 Neurons.
- **Le quota épuisé donne « se repose »** : un `FakeModel` qui lève l'erreur de quota fait renvoyer `{ kind: 'resting' }` par `ask`, sans exception.

## 6. Où la conception cesse de tenir

- **Au-delà d'environ 98 questions par jour** (pic de trafic ou robot), le quota gratuit est épuisé jusqu'à 00:00 UTC (01:00 à Paris en hiver).
  - **Ce que voit le Visiteur** : dans la langue du site, « Le Guide se repose jusqu'à demain. En attendant : Expériences, Projets, Compétences, Contact », avec des liens vers ces sections. Le reste du site, statique, fonctionne normalement.
  - Le coût reste de **0 €**, garanti par la plateforme (F4) : le pire cas est une panne du Guide, jamais une facture.
- **Si un seul Visiteur (ou un robot) envoie beaucoup de questions**, il peut épuiser le quota de la journée pour tout le monde. On l'accepte (voir § 7).
- **Si le contenu du site grossit au-delà d'environ 20 000 tokens par langue**, le prompt ne tient plus. Le test du § 5 échoue, et il faudra choisir des extraits (RAG) ou réduire le nombre de questions par jour.
- **Si Cloudflare change ses prix ou son quota**, on met à jour F5 et on refait le calcul du § 2.

## 7. Laissé de côté exprès

- **Limite par Visiteur (par adresse IP)** : il faudrait stocker les adresses IP des Visiteurs, ce qui est une donnée personnelle. Pour un portfolio, on préfère qu'un abus rende le Guide indisponible jusqu'au lendemain.
- **Offre gratuite de l'API Gemini (Google)** : le contenu envoyé, donc les questions des Visiteurs, sert à « améliorer leurs produits », et les quotas de Gemma n'y sont pas clairement publiés.
- **RAG et base vectorielle** : le contenu tient entièrement dans le contexte (F3). Ce serait un service de plus sans gain.
- **Mémoire entre les visites** : rien n'est stocké côté serveur. L'historique vit dans la page et disparaît quand on la ferme.
- **Repli vers un modèle payant** quand le quota est épuisé : contraire au budget de 0 €.

## 8. À mesurer une fois le Guide en place

- Remplacer l'hypothèse H3 par les vrais comptes de tokens que renvoie Workers AI à chaque appel.
- Relever chaque mois le nombre de questions par jour, pour confronter H2 à la réalité.
