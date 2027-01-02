# Evidence Plan — Complex Web Services 2026

Copie de ce qui est saisi dans l'Evidence Plan de la [plateforme du cours](https://cws-workspace-production.azurewebsites.net/), le 2027-01-02. Le texte du plan est en anglais, comme le cours. La plateforme permet de modifier les niveaux et le plan jusqu'au **4 janvier, 23 h 59** : toute modification se reporte ici.

**Evidence Project déclaré pour C1, C2 et C3** : https://github.com/MaximeMorotti/portfolio, à la place du fork `MaximeMorotti/MATHutrice` que la plateforme lit par défaut.

## C1 : concevoir à partir d'un nombre

| Point | Niveau         | Lien donné                                                                                                                                               |
| ----- | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| C1.a  | I have done it | [Issue #15](https://github.com/MaximeMorotti/portfolio/issues/15)                                                                                        |
| C1.b  | I have done it | [Issue #15](https://github.com/MaximeMorotti/portfolio/issues/15)                                                                                        |
| C1.c  | I have done it | [`worker/guide.ts`, L3-L26](https://github.com/MaximeMorotti/portfolio/blob/d8c6e821e7eff438dfede22497f36f53a07499ee/worker/guide.ts#L3-L26)             |
| C1.d  | I have done it | [`worker/guide.test.ts`, L47-L84](https://github.com/MaximeMorotti/portfolio/blob/d8c6e821e7eff438dfede22497f36f53a07499ee/worker/guide.test.ts#L47-L84) |
| C1.e  | I have done it | [Issue #15](https://github.com/MaximeMorotti/portfolio/issues/15)                                                                                        |

### Plan

> My Evidence Project is the Guide, the chatbot of my portfolio site. Design Document: issue #15.
>
> C1.a: issue #15, section 1. The number came first: 0 euro a month and at least 50 questions a day, so at most 200 Neurons per question. Section 3 lists the choices it decided (model, context, answer length, history).
>
> C1.b: issue #15, section 2. Assumptions (50 questions a day, 4 characters per token), facts in the code with file and line, and the platform's free allowance of 10,000 Neurons a day. 10,000 / 50 = 200.
>
> C1.c: issue #15, section 4, and worker/guide.ts, lines 3 to 26. The seam is the guide module: ask(), with the GuideModel passed in. It earns its place by locality: prices, budget and answer-length rule are in this one file.
>
> C1.d: worker/guide.test.ts, lines 47 to 84. The test calls ask() with a fake model and checks that no question costs more than 200 Neurons, from 0 to 50 exchanges, in both languages.
>
> C1.e: issue #15, sections 7 and 8. Past about 59 questions in a day, the Visitor reads that the Guide is resting until tomorrow, and the site still works. Left out on purpose: a limit per Visitor, because it would mean storing IP addresses.

### À lire

> Branch main. Start with issue #15, the Design Document: https://github.com/MaximeMorotti/portfolio/issues/15 . Then worker/guide.ts and worker/guide.test.ts. Spec: issue #16. Implementation: pull request #23.

### Exemple pour l'Oral

> The 200-Neuron budget per question: the calculation in issue #15, section 2, the constant in worker/guide.ts, and the test in worker/guide.test.ts that fails if a question costs more.

## C2 : le pipeline

| Point | Niveau         | Lien donné                                                                                                                                       |
| ----- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| C2.a  | I have done it | [Run rouge de l'Architecture Check](https://github.com/MaximeMorotti/portfolio/actions/runs/51104519250)                                         |
| C2.b  | I have done it | [PR #23](https://github.com/MaximeMorotti/portfolio/pull/23)                                                                                     |
| C2.c  | I have done it | [Ruleset « Protection de main »](https://github.com/MaximeMorotti/portfolio/rules/28923057)                                                      |
| C2.d  | I have done it | [`ci.yml`, L53-L131](https://github.com/MaximeMorotti/portfolio/blob/d8c6e821e7eff438dfede22497f36f53a07499ee/.github/workflows/ci.yml#L53-L131) |
| C2.e  | I have done it | [Log de la Promotion](https://github.com/MaximeMorotti/portfolio/actions/runs/49106235962)                                                       |
| C2.f  | I have done it | [Issue #15](https://github.com/MaximeMorotti/portfolio/issues/15)                                                                                |
| C2.g  | I understand   | Aucun : ni coût d'un push chiffré, ni mise à niveau passée dans le pipeline                                                                      |

### Plan

> My Evidence Project is the Guide, the chatbot of my portfolio site. Pipeline spec: issue #19. First version: pull request #20.
>
> C2.a: .dependency-cruiser.cjs holds the two rules: the allowed dependencies between the content, the page and the Worker, and the content read only through its public entry. Run 51104519250 (pull request #25) is red and prints the rule, the importing file and the imported file: allowed-dependencies/page, src/sections/Guide.tsx to worker/index.ts. Run 51105161932 is green after the fix.
>
> C2.b: pull request #23. The test of the 200-Neuron number was pushed before the code: job check red in run 49241680643, then green in run 49245661859. Pull request #25 shows the same for the architecture job, on a real forbidden import.
>
> C2.c: ruleset 28923057 on main. It requires a pull request and the jobs check, architecture and build green, and nobody can bypass it.
>
> C2.d: .github/workflows/ci.yml, lines 53 to 131. The build job builds dist/ once for the commit. The deploy job needs check, architecture and build, and deploys that same dist/. My project deploys a Cloudflare Worker version, not a container image.
>
> C2.e: promotion log, run 49106235962: "Skipped run #14 (4ef443c): deploy failed", then "Took run #13 (c4dd3a2)". The failed staging deploy is run 49106090335.
>
> C2.f, at the Eval: the pipeline does not check that the Guide's answers are right. The Set of Probe Questions does, on the real model, run by hand before a Release: worker/probeQuestions.ts.
>
> C2.g, at the Eval: a breaking upgrade, Cloudflare retiring the model or changing its prices. Issue #15, section 9: change the prices in worker/guide.ts, and the test says whether the number still holds before anything is deployed.

### À lire

> Branch main. Read .github/workflows/ci.yml, .github/workflows/promotion.yml and .dependency-cruiser.cjs. Pull requests #20 (pipeline), #23 (red then green) and #25 (Architecture Check red then green). Ruleset: https://github.com/MaximeMorotti/portfolio/rules/28923057 . Promotion log: https://github.com/MaximeMorotti/portfolio/actions/runs/49106235962

### Exemple pour l'Oral

> The promotion log of run 49106235962: staging failed for commit 4ef443c, so the Promotion skipped that run and kept the last version that had passed staging.

## C3 : les erreurs en production

| Point | Niveau         | Lien donné                                                                                                                                         |
| ----- | -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| C3.a  | I have done it | [Issue #27](https://github.com/MaximeMorotti/portfolio/issues/27)                                                                                  |
| C3.b  | I have done it | [`worker/signals.ts`, L21-L60](https://github.com/MaximeMorotti/portfolio/blob/d8c6e821e7eff438dfede22497f36f53a07499ee/worker/signals.ts#L21-L60) |
| C3.c  | I have done it | [Error Ledger](https://github.com/MaximeMorotti/portfolio/blob/main/complex%20web%20service/error-ledger.md)                                       |
| C3.d  | I have done it | [Error Ledger](https://github.com/MaximeMorotti/portfolio/blob/main/complex%20web%20service/error-ledger.md)                                       |
| C3.e  | I have done it | [PR #28](https://github.com/MaximeMorotti/portfolio/pull/28)                                                                                       |
| C3.f  | I have done it | [PR #30](https://github.com/MaximeMorotti/portfolio/pull/30)                                                                                       |

### Plan

> My Evidence Project is the Guide, the chatbot of my portfolio site, in production since 22 December 2026. Signals spec: issue #17. Errors found and fixed: issue #27. Error Ledger: complex web service/error-ledger.md (in French). My PostHog dashboard is behind a login: I will show it at the Eval, and its figures are in the Error Ledger.
>
> C3.a: issue #27. Real Visitors met timeouts and empty answers that the code did not predict. They depend on real questions and on the real model.
>
> C3.b: worker/signals.ts, lines 21 to 60, and its tests. Each request carries the id of the Visit in the X-Guide-Visit header. A request with no valid Visit is sent under one fixed name, guide-worker-no-visit. The id is random and says nothing about the person.
>
> C3.c: Error Ledger, table "Erreurs". Errors are ranked by Visits reached, then by rate (errors divided by questions). On version a0fc103, guide_timeout reached 2 Visits out of 7, for 2 questions out of 45.
>
> C3.d: Error Ledger, guide_timeout on version 86d4cba, left for later: 1 Visit and 1 question out of 16, too little data to compare it with the version before.
>
> C3.e: pull request #28, red then green. CI run 51273155592, Promotion run 51273411268, then the rates by version in the Error Ledger. What the data shows: empty answers, which no event counted before, are now counted (3 out of 16 questions). What it does not show yet: a lower error rate, because there was only one Visit after the deploy when I read it on 23 December.
>
> C3.f: a reply with no text was counted as guide_model_error instead of guide_empty_answer, so the rate of empty answers read 3 out of 16 instead of 4 out of 16. Pull request #30 changes the code so that both count as an empty answer.

### À lire

> Branch main. Error Ledger: https://github.com/MaximeMorotti/portfolio/blob/main/complex%20web%20service/error-ledger.md . Issue #27 and its comments (production data, fixes, runs). Code: worker/signals.ts and worker/signals.test.ts. Pull requests #26 (signals), #28 and #30 (fixes).

### Exemple pour l'Oral

> The empty answer: a Visitor saw nothing on screen while PostHog showed no error. Pull request #28 turned it into a counted failure, guide_empty_answer, and the next Visit showed it in production.
