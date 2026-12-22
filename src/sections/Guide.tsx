import * as m from 'motion/react-m'
import { useEffect, useId, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { maxQuestionLength, type Content, type Language, type UiLabels } from '../content'
import { askGuide, type Exchange, type GuideAction, type GuideReply } from './guideClient'

type GuideProps = {
  content: Content
  // The Langue d'affichage: the Guide reads the content of this language only.
  language: Language
  setLanguage: (language: Language) => void
  // The content of any language: the offer to switch is written in the language offered.
  getContent: (language: Language) => Content
}

// One question of the conversation and what came back: nothing yet (the Guide is
// answering), a reply, or a failure of the request.
// `note`: what the Guide did, said after the answer ("I opened the page of GUESS.ARC").
// `offer`: the language the Guide offers to switch to, until the Visiteur answers.
type Entry = {
  question: string
  reply?: GuideReply | 'failed'
  note?: string
  offer?: Language
}

// The name of a section of the home page, as the Guide says it after taking the
// Visiteur there.
function placeName(sectionId: string, ui: Content['ui']): string | undefined {
  const names: Record<string, string> = {
    top: ui.guide.top,
    about: ui.about.heading,
    experience: ui.experiences.heading,
    education: ui.education.heading,
    skills: ui.skills.heading,
    projects: ui.projects.heading,
    engagements: ui.engagements.heading,
  }
  return names[sectionId]
}

// The Guide: a floating button at the bottom right of every page opens a panel where the
// Visiteur asks a question. Mounted once for the whole site (App.tsx), outside the pages,
// so the panel stays open while a Guide Action changes the page under it.
export function Guide({ content, language, setLanguage, getContent }: GuideProps) {
  const labels = content.ui.guide
  const navigate = useNavigate()
  const location = useLocation()
  const [open, setOpen] = useState(false)
  // The conversation lives in the page only: it is gone when the tab closes.
  const [entries, setEntries] = useState<Entry[]>([])
  const [question, setQuestion] = useState('')
  const waiting = entries.at(-1)?.reply === undefined && entries.length > 0
  const openButton = useRef<HTMLButtonElement>(null)
  const questionField = useRef<HTMLInputElement>(null)
  const titleId = useId()
  const panelId = useId()
  const rulesId = useId()
  // The rules show while the pointer is on the "?" button, and stay once it is clicked.
  const [rulesPinned, setRulesPinned] = useState(false)
  const [rulesHovered, setRulesHovered] = useState(false)
  const rulesShown = rulesPinned || rulesHovered

  // The field takes the keyboard as soon as the panel opens.
  useEffect(() => {
    if (open) questionField.current?.focus()
  }, [open])

  const send = async () => {
    const asked = question.trim()
    if (!asked || waiting) return
    // The earlier answers, oldest first, sent with the question for follow-ups.
    const history: Exchange[] = entries.flatMap(({ question, reply }) =>
      typeof reply === 'object' && reply.kind === 'answer'
        ? [{ question, answer: reply.text }]
        : [],
    )
    setQuestion('')
    setEntries((current) => [...current, { question: asked }])
    let reply: Entry['reply']
    try {
      reply = await askGuide(asked, history, language)
    } catch {
      reply = 'failed'
    }
    const action = typeof reply === 'object' && reply.kind === 'answer' ? reply.action : undefined
    // Switching the language changes every text on screen, the Guide's included: it waits
    // for the Visiteur to confirm. The other Actions run at once.
    const offer =
      action?.type === 'switchLanguage' && action.language !== language
        ? action.language
        : undefined
    const note = action && !offer ? takeAction(action) : undefined
    // A function of the current state: the reply goes on the last entry, whatever
    // happened to the panel meanwhile.
    setEntries((current) => [...current.slice(0, -1), { question: asked, reply, note, offer }])
  }

  // The Visiteur's answer to an offer: the offer goes away, and the site switches or not.
  const answerOffer = (index: number, accept: boolean) => {
    const offer = entries[index]?.offer
    setEntries((current) =>
      current.map((entry, at) => (at === index ? { ...entry, offer: undefined } : entry)),
    )
    if (accept && offer) setLanguage(offer)
    questionField.current?.focus()
  }

  // Runs a Guide Action with the site's own router, so the browser's Back button undoes
  // it. Returns what to tell the Visiteur, or nothing for an Action it cannot run.
  const takeAction = (action: GuideAction): string | undefined => {
    if (action.type === 'openProject') {
      const project = content.projects.find(({ id }) => id === action.projectId)
      if (!project) return undefined
      navigate(`/projects/${project.id}`)
      return labels.didOpen.replace('{project}', project.title)
    }
    if (action.type === 'goToSection') {
      const place = placeName(action.sectionId, content.ui)
      if (!place) return undefined
      const hash = `#${action.sectionId}`
      // Already at this address: the router would not move, so scroll here.
      if (location.pathname === '/' && location.hash === hash) {
        document.getElementById(action.sectionId)?.scrollIntoView()
      } else {
        navigate(`/${hash}`)
      }
      return labels.didGoTo.replace('{place}', place)
    }
    return undefined
  }

  const close = () => {
    setOpen(false)
    // Back to the button that opened the panel: the keyboard user is not lost.
    openButton.current?.focus()
  }

  return (
    <div className="fixed right-4 bottom-4 z-40 flex flex-col items-end gap-3">
      {open && (
        // A fade, and a short rise that Motion drops when the system asks for less motion.
        // Above the button; on a phone, from one edge of the screen to the other.
        <m.div
          id={panelId}
          role="dialog"
          aria-labelledby={titleId}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          onKeyDown={(event) => {
            if (event.key === 'Escape') close()
          }}
          className="fixed inset-x-4 bottom-20 flex max-h-[70vh] flex-col sm:left-auto sm:w-96 overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-700 shadow-xl dark:border-white/10 dark:bg-night dark:text-slate-300"
        >
          <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-white/10 dark:bg-white/[0.03]">
            <div className="flex items-center gap-2">
              <h2 id={titleId} className="font-semibold text-slate-900 dark:text-white">
                {labels.title}
              </h2>
              <button
                type="button"
                onClick={() => setRulesPinned(!rulesPinned)}
                onMouseEnter={() => setRulesHovered(true)}
                onMouseLeave={() => setRulesHovered(false)}
                aria-label={labels.rulesButton}
                aria-expanded={rulesShown}
                aria-controls={rulesShown ? rulesId : undefined}
                className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-400 text-xs font-bold text-slate-600 hover:border-slate-900 hover:text-slate-900 dark:border-slate-400 dark:text-slate-300 dark:hover:border-white dark:hover:text-white"
              >
                <span aria-hidden="true">?</span>
              </button>
            </div>
            <button
              type="button"
              onClick={close}
              aria-label={labels.close}
              className="rounded-full px-2 text-lg leading-none text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>
          {rulesShown && (
            <ul
              id={rulesId}
              className="flex list-disc flex-col gap-1 border-b border-slate-200 bg-slate-50 py-3 pr-4 pl-8 text-xs text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300"
            >
              {labels.rules.map((rule) => (
                <li key={rule}>{rule}</li>
              ))}
            </ul>
          )}
          {/* role="log": a screen reader reads each new message as it arrives. */}
          <div role="log" className="flex flex-1 flex-col gap-3 overflow-y-auto px-4 py-3 text-sm">
            <p>{labels.intro}</p>
            {entries.map((entry, index) => (
              <div key={index} className="flex flex-col gap-2">
                <p className="self-end rounded-2xl rounded-br-sm bg-brand-50 px-3 py-2 text-slate-900 dark:bg-white/10 dark:text-white">
                  {entry.question}
                </p>
                <GuideMessage entry={entry} ui={content.ui} />
                {entry.offer && (
                  <LanguageOffer
                    language={entry.offer}
                    labels={getContent(entry.offer).ui.guide.languageOffer}
                    onAnswer={(accept) => answerOffer(index, accept)}
                  />
                )}
                {entry.note && (
                  <p className="text-xs font-semibold text-brand-600 dark:text-brand-300">
                    {entry.note}
                  </p>
                )}
              </div>
            ))}
          </div>
          <form
            onSubmit={(event) => {
              event.preventDefault()
              void send()
            }}
            className="flex gap-2 border-t border-slate-200 p-3 dark:border-white/10"
          >
            <input
              ref={questionField}
              type="text"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              // The same limit as the Worker, which refuses a longer question.
              maxLength={maxQuestionLength}
              aria-label={labels.question}
              placeholder={labels.question}
              className="min-w-0 flex-1 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-500 dark:border-white/20 dark:bg-white/5 dark:text-white dark:placeholder:text-slate-400"
            />
            <button
              type="submit"
              disabled={waiting}
              className="rounded-lg bg-brand-600 px-3 py-2 text-sm font-semibold text-white hover:bg-brand-700 disabled:opacity-60 dark:bg-brand-300 dark:text-slate-950 dark:hover:bg-brand-400"
            >
              {labels.send}
            </button>
          </form>
          <p className="px-3 pb-3 text-xs text-slate-600 dark:text-slate-400">{labels.notice}</p>
        </m.div>
      )}
      <button
        ref={openButton}
        type="button"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => (open ? close() : setOpen(true))}
        className="rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white shadow-lg hover:bg-brand-700 dark:bg-brand-300 dark:text-slate-950 dark:hover:bg-brand-400"
      >
        {labels.open}
      </button>
    </div>
  )
}

// What the Guide said for one question.
const linkClass =
  'font-semibold text-link-600 hover:text-link-800 dark:text-link-400 dark:hover:text-link-300'

function GuideMessage({ entry, ui }: { entry: Entry; ui: Content['ui'] }) {
  const labels = ui.guide
  const { reply } = entry
  if (reply === undefined) {
    return <p className="text-slate-600 italic dark:text-slate-400">{labels.waiting}</p>
  }
  if (reply === 'failed') return <p>{labels.error}</p>
  if (reply.kind === 'resting') {
    // The quota of the free Guide is reached: the contact links of the footer (on every
    // page), then the sections that hold most answers.
    const sections = [
      ['experience', ui.experiences.heading],
      ['projects', ui.projects.heading],
      ['skills', ui.skills.heading],
    ] as const
    return (
      <div className="flex flex-col gap-1">
        <p>{labels.resting}</p>
        <p>
          <a href="#contact" className={linkClass}>
            {labels.restingContact}
          </a>
        </p>
        <p>{labels.restingMeanwhile}</p>
        <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
          {sections.map(([id, name]) => (
            <li key={id}>
              <Link to={`/#${id}`} className={linkClass}>
                {name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    )
  }
  return <p className="whitespace-pre-line">{reply.text}</p>
}

// The offer to switch the Langue d'affichage, in the language it offers: a Visiteur who
// writes in French reads it in French. `lang` tells screen readers which voice to use.
function LanguageOffer({
  language,
  labels,
  onAnswer,
}: {
  language: Language
  labels: UiLabels['guide']['languageOffer']
  onAnswer: (accept: boolean) => void
}) {
  const buttonClass = 'rounded-lg px-3 py-1.5 text-sm font-semibold'
  return (
    <div
      lang={language}
      className="flex flex-col gap-2 rounded-xl border border-slate-200 p-3 dark:border-white/10"
    >
      <p className="text-slate-900 dark:text-white">{labels.question}</p>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onAnswer(true)}
          className={`${buttonClass} bg-brand-600 text-white hover:bg-brand-700 dark:bg-brand-300 dark:text-slate-950 dark:hover:bg-brand-400`}
        >
          {labels.confirm}
        </button>
        <button
          type="button"
          onClick={() => onAnswer(false)}
          className={`${buttonClass} border border-slate-300 text-slate-700 hover:bg-slate-50 dark:border-white/20 dark:text-slate-300 dark:hover:bg-white/5`}
        >
          {labels.keep}
        </button>
      </div>
    </div>
  )
}
