// Content check: refuses to publish incomplete content or an Information privée.
// Pure function: it reads the content of both languages and returns the problems,
// it never reads files itself. It only sees content files, never the CV PDFs
// (which carry the phone number on purpose).
import { languages, type Language } from './types'

// A union of object shapes told apart by `kind`: after `if (problem.kind === 'missing-translation')`,
// TypeScript knows which fields exist (no `match` on that one).
export type Problem =
  | { kind: 'missing-translation' | 'duplicate-id'; language: Language; path: string }
  | {
      // broken-reference: `match` is an id that names no Compétence (or no Fiche projet).
      kind: 'forbidden-term' | GenericKind | 'broken-reference'
      language: Language
      path: string
      match: string
    }

// `unknown` instead of `Content`: the check walks any tree of data, so tests can
// give it a tiny made-up content instead of a full one.
// `readonly string[]`: a list the function promises not to modify.
export function checkContent(
  contents: Record<Language, unknown>,
  forbiddenTerms: readonly string[] = [],
): Problem[] {
  const trees = languages.map((language) => ({ language, ...collectTexts(contents[language]) }))
  const forbidden = forbiddenTerms.map((term) => ({ term, pattern: wholeWords(term) }))

  const problems: Problem[] = []

  for (const { language, duplicateIds } of trees) {
    for (const path of duplicateIds) problems.push({ kind: 'duplicate-id', language, path })
  }

  for (const language of languages) {
    problems.push(...findBrokenReferences(contents[language], language))
  }

  for (const { language, texts } of trees) {
    for (const other of trees) {
      if (other.language === language) continue
      for (const path of other.texts.keys()) {
        if (!texts.has(path)) problems.push({ kind: 'missing-translation', language, path })
      }
    }
  }

  for (const { language, texts } of trees) {
    for (const [path, text] of texts) {
      for (const { term, pattern } of forbidden) {
        if (pattern.test(normalize(text))) {
          problems.push({ kind: 'forbidden-term', language, path, match: term })
        }
      }
      for (const { kind, pattern } of genericPatterns) {
        for (const found of text.matchAll(pattern)) {
          problems.push({ kind, language, path, match: found[0] })
        }
      }
    }
  }

  return problems
}

// A Projet vitrine, an Expérience or a TP guidé lists the ids of the Compétences it
// proves; an Expérience may also name its Fiche projet. Each id must exist, or the
// site would show a proof under no Compétence, or a link to no page.
function findBrokenReferences(content: unknown, language: Language): Problem[] {
  const skillIds = new Set(
    entriesOf(content, 'skills').flatMap((group) => entriesOf(group, 'skills').map(idOf)),
  )
  const projectIds = new Set(entriesOf(content, 'projects').map(idOf))

  const problems: Problem[] = []
  const report = (path: string, match: unknown) =>
    problems.push({ kind: 'broken-reference', language, path, match: String(match) })

  for (const list of ['projects', 'experiences', 'guidedLabs']) {
    entriesOf(content, list).forEach((entry, index) => {
      // `??`: the id, or the position in the list when the entry has none.
      const path = `${list}[${idOf(entry) ?? index}]`
      const skills = 'skills' in entry && Array.isArray(entry.skills) ? entry.skills : []
      // A Compétence listed twice would show the same proof twice.
      skills.forEach((skill, position) => {
        if (!skillIds.has(skill)) report(`${path}.skills`, skill)
        else if (skills.indexOf(skill) !== position)
          problems.push({ kind: 'duplicate-id', language, path: `${path}.skills[${skill}]` })
      })
      if ('projectId' in entry && entry.projectId !== undefined && !projectIds.has(entry.projectId))
        report(`${path}.projectId`, entry.projectId)
    })
  }
  return problems
}

// The objects of the list `node[key]`, or none if there is no such list.
// `object` is any value that is an object (not a text, a number…), so `'skills' in entry` is allowed.
// `as Record<string, unknown>` tells TypeScript to read the object as a dictionary of
// unknown values, and `(item): item is object =>` that the items kept by filter are objects.
function entriesOf(node: unknown, key: string): object[] {
  if (typeof node !== 'object' || node === null || !(key in node)) return []
  const list: unknown = (node as Record<string, unknown>)[key]
  return Array.isArray(list)
    ? list.filter((item): item is object => typeof item === 'object' && item !== null)
    : []
}

function idOf(entry: object): unknown {
  return 'id' in entry ? entry.id : undefined
}

// The local list file: one term per line. Anything after # is a comment.
export function parsePrivateTerms(fileText: string): string[] {
  return fileText
    .split('\n')
    .map((line) => line.replace(/#.*/, '').trim())
    .filter((line) => line !== '')
}

// The problems always looked for, with or without the local list of forbidden terms.
type GenericKind = 'phone-number' | 'cover-letter' | 'email-address'

const genericPatterns: { kind: GenericKind; pattern: RegExp }[] = [
  {
    kind: 'phone-number',
    // One pattern with two alternatives, so a number is reported once:
    // international (+33 6 12 34 56 78, +33 (0)6 12 34 56 78, 0044 20 7946 0958)
    // or French national (06 12 34 56 78, 06.12.34.56.78, 0612345678).
    pattern:
      /(?:\+|\b00)\s*\(?\d{1,3}\)?(?:[\s.()-]*\d){8,}|(?<![\d+])\b0[1-9](?:[\s.-]?\d{2}){4}\b/g,
  },
  { kind: 'cover-letter', pattern: /\b(?:cover|motivation)\s+letters?\b/gi },
  { kind: 'cover-letter', pattern: /\blettres?\s+de\s+motivation\b/gi },
  // A whole address. The site keeps the e-mail split in two (see contact.ts) and joins
  // it in the browser only, so that robots reading the page source never find it.
  // Each part of the domain starts with a letter, and it ends in letters (.com, .fr):
  // "python@3.11" or "logo@2x.png" are not addresses.
  {
    kind: 'email-address',
    pattern: /[\w.+-]+@[a-z][\w-]*(?:\.[a-z][\w-]*)*\.[a-z]{2,}\b/gi,
  },
]

// Every non-empty text of the tree, keyed by its path (e.g. "profile.title").
// List entries that have an id are keyed by that id ("projects[oceens].title"),
// so that two languages listing them in a different order still match.
// An id used twice in the same list would merge two entries: it is reported.
function collectTexts(
  node: unknown,
  path = '',
  found = { texts: new Map<string, string>(), duplicateIds: [] as string[] },
) {
  if (typeof node === 'string') {
    if (node.trim() !== '') found.texts.set(path, node)
  } else if (typeof node === 'number' || typeof node === 'boolean') {
    found.texts.set(path, String(node))
  } else if (Array.isArray(node)) {
    const seenIds = new Set<string>()
    node.forEach((item, index) => {
      const key = hasId(item) ? item.id : String(index)
      if (hasId(item)) {
        if (seenIds.has(item.id)) found.duplicateIds.push(`${path}[${key}]`)
        seenIds.add(item.id)
      }
      collectTexts(item, `${path}[${key}]`, found)
    })
  } else if (typeof node === 'object' && node !== null) {
    for (const [key, value] of Object.entries(node)) {
      collectTexts(value, path === '' ? key : `${path}.${key}`, found)
    }
  }
  return found
}

// `item is { id: string }` is a type guard: where this function returns true,
// TypeScript treats `item` as an object with a text `id`, so `item.id` is allowed.
function hasId(item: unknown): item is { id: string } {
  return typeof item === 'object' && item !== null && 'id' in item && typeof item.id === 'string'
}

// The term as whole words: "Ada" matches "Ada Lovelace" but not "Canada".
function wholeWords(term: string) {
  const escaped = normalize(term).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`(?<![\\p{L}\\p{N}])${escaped}(?![\\p{L}\\p{N}])`, 'u')
}

// One spelling for a term: lower case, no accents, straight apostrophes, single
// plain spaces. "L’Acmé Corp" (curly apostrophe, non-breaking space) and "l'acme corp" are the same term.
function normalize(text: string) {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/[‘’ʼ]/g, "'")
    .replace(/\s+/g, ' ')
    .toLowerCase()
}
