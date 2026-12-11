# À faire — Complex Web Services

**Avant le 4 janvier 2027 (Reading Day)** : l'enseignant ne lit que ce qui est poussé avant cette date.
Oral le 8 janvier 2027. Le détail de chaque étape est dans [`roadmap.md`](roadmap.md).

## Fait

- [x] C1 : Design Document publié dans l'[issue #15](https://github.com/MaximeMorotti/portfolio/issues/15) (au plus 200 Neurons par question)
- [x] Glossaire à jour (Action du Guide, Question témoin, Visite)
- [x] Spec du Guide publiée : [issue #16](https://github.com/MaximeMorotti/portfolio/issues/16)
- [x] Secrets Cloudflare dans GitHub (`CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`)

## À faire, dans l'ordre

- [ ] 1. Fusionner la branche `worktree-design-doc-guide` dans `main` — **moi** (Claude ouvre la PR)
- [ ] 2. Lancer `/to-spec` pour la Spec C2 (le pipeline) — **moi** (Claude rédige)
- [ ] 3. Implémenter la Spec C2 : jobs `architecture`, `build`, `deploy` vers staging, Promotion en production — Claude
- [ ] 4. Régler le ruleset de `main` : PR obligatoire, jobs `check` et `architecture` verts — **moi**
- [ ] 5. Couper le déploiement automatique de Cloudflare (Workers & Pages → `portfolio` → Settings → Builds), après un déploiement par la CI réussi — **moi**
- [ ] 6. Implémenter #16 avec `/tdd` : PR rouge et bloquée, puis verte — Claude
- [ ] 7. C3 : Spec PostHog, puis erreurs réelles dans l'Error Ledger — plus tard
- [ ] 8. Remplir l'Evidence Plan sur la plateforme avec les liens (#15, PR, runs, ruleset) — **moi, avant le 4 janvier**

## Avant l'Oral (8 janvier)

- [ ] Préparer la réponse au Twist à partir du nombre de #15 (200 Neurons par question)
- [ ] Préparer C2.f (justesse des réponses, Jeu de Questions témoins) et C2.g (coût d'un push, retrait de Gemma 4), à partir de #15 § 9
