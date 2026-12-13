// Architecture Check (job `architecture` de la CI, et `npm run check:architecture`).
// Deux règles sur les imports, toutes deux bloquantes (`error`) :
//   1. Dépendances permises (trois volets : le contenu, la page, le Worker).
//   2. Interface publique du contenu : on n'y entre que par src/content/index.ts.
// Les zones :
//   - le contenu : src/content/ (des données, ADR 0001) ;
//   - la page : le reste de src/ (React) ;
//   - le Worker : worker/ (le code serveur du Guide, ajouté par #16 ; la règle s'y
//     applique dès que le dossier existe).
// Les imports de type comptent aussi (`tsPreCompilationDeps`).
// Chaque `comment` est affiché sous l'import fautif : il dit comment le corriger.

const content = '^src/content/'
const page = '^src/(?!content/)'
const worker = '^worker/'

/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    // Règle 1, volet contenu : le contenu reste des données.
    {
      name: 'allowed-dependencies/content',
      severity: 'error',
      comment:
        'The content (src/content) is data: it must import nothing from the page (src) or the Worker (worker). Move the shared code into src/content, or pass the value in from the caller.',
      from: { path: content },
      to: { path: `${page}|${worker}` },
    },
    // Règle 1, volet page : le budget et le prompt du Guide ne partent jamais au navigateur.
    {
      name: 'allowed-dependencies/page',
      severity: 'error',
      comment:
        "The page (src) must never import the Worker (worker): the Guide's server code would ship to the browser. Call the Worker over HTTP (POST /api/guide) instead.",
      from: { path: page },
      to: { path: worker },
    },
    // Règle 1, volet Worker : le Worker ne dépend que du contenu (et de ses propres fichiers).
    {
      name: 'allowed-dependencies/worker',
      severity: 'error',
      comment:
        'The Worker (worker) may only import the content (src/content), never the page (React components, hooks). Move what it needs into src/content or into worker/.',
      from: { path: worker },
      to: { path: page },
    },
    // Règle 2 : hors du contenu, on ne lit le contenu que par son entrée publique.
    {
      name: 'content-public-entry',
      severity: 'error',
      comment:
        'Outside src/content, read the content through its public entry (import from src/content), not its inner files: export what you need from src/content/index.ts.',
      from: { path: `${page}|${worker}` },
      to: { path: content, pathNot: '^src/content/index\\.ts$' },
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    includeOnly: '^(src|worker)/',
    tsPreCompilationDeps: true,
    tsConfig: { fileName: 'tsconfig.app.json' },
    enhancedResolveOptions: {
      exportsFields: ['exports'],
      conditionNames: ['import', 'require', 'node', 'default', 'types'],
    },
  },
}
