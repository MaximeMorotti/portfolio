import type { Language } from '../content'

// The page's side of the HTTP contract of the Guide: POST /api/guide with
// { question, history, language }, answered with a GuideReply as JSON.
// The types are written again here, not imported from worker/: the page never imports
// the Worker (Architecture Check), so the Guide's prompt and budget never reach the browser.

export type Exchange = { question: string; answer: string }

export type GuideAction =
  | { type: 'goToSection'; sectionId: string }
  | { type: 'openProject'; projectId: string }
  | { type: 'switchLanguage'; language: Language }
  | { type: 'openCv'; language: Language }
  | { type: 'setTheme'; theme: 'light' | 'dark' }

export type GuideReply =
  // `language`: the language the Guide answered in, when the Worker could tell (#27).
  { kind: 'answer'; text: string; language?: Language; action?: GuideAction } | { kind: 'resting' }

// The Visit (#17): an id drawn at random the first time the Guide is used in a tab. It
// lives in sessionStorage: it survives a reload and is gone when the tab closes. It says
// nothing about the Visiteur; the Worker counts the Guide's errors by Visit.
function visitId(): string {
  let id = sessionStorage.getItem('guideVisit')
  if (!id) {
    id = crypto.randomUUID()
    sessionStorage.setItem('guideVisit', id)
  }
  return id
}

// What askGuide throws when the Worker answers 504: the model took longer than the
// Worker's time limit. Trying again may work, unlike the other failures.
// `class … extends Error`: an error of its own kind, which the panel tells apart from
// the others with `error instanceof GuideTimeout` (true only for an error made here).
export class GuideTimeout extends Error {
  constructor() {
    super('The Guide took too long to answer')
    this.name = 'GuideTimeout'
  }
}

// Throws GuideTimeout when the Guide took too long. Throws any other error when the
// request fails or the answer is not a GuideReply: the panel then says the Guide could
// not answer, and nothing else on the page changes.
export async function askGuide(
  question: string,
  history: Exchange[],
  language: Language,
): Promise<GuideReply> {
  const response = await fetch('/api/guide', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'X-Guide-Visit': visitId(),
      // Set by hand on Maxime's browsers, so that his own questions can be left out.
      ...(localStorage.getItem('guideOwner') === '1' ? { 'X-Guide-Owner': '1' } : {}),
    },
    body: JSON.stringify({ question, history, language }),
  })
  if (response.status === 504) throw new GuideTimeout()
  if (!response.ok) throw new Error(`The Guide answered ${response.status}`)
  const reply = (await response.json()) as GuideReply
  if (reply?.kind === 'resting') return reply
  if (reply?.kind === 'answer' && typeof reply.text === 'string') return reply
  throw new Error('The Guide sent an unexpected reply')
}
