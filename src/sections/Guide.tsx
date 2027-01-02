import * as m from 'motion/react-m'
import { useEffect, useId, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { maxQuestionLength, type Content, type Language, type UiLabels } from '../content'
import type { Theme } from '../theme/useTheme'
import { CvPreviewDialog } from './CvPreview'
import {
  askGuide,
  GuideTimeout,
  type Exchange,
  type GuideAction,
  type GuideReply,
} from './guideClient'

type GuideProps = {
  content: Content
  // The Langue d'affichage: the Guide reads the content of this language only.
  language: Language
  setLanguage: (language: Language) => void
  // The content of any language: the offer to switch is written in the language offered.
  getContent: (language: Language) => Content
  // The theme on screen, and the setter the theme button shares (Action setTheme).
  dark: boolean
  setTheme: (theme: Theme) => void
}

// One question of the conversation and what came back: nothing yet (the Guide is
// answering), a reply, a timeout (the Guide took too long), or another failure.
// `history`: the earlier exchanges sent with the question, sent again by Try again.
// `note`: what the Guide did, said after the answer ("I opened the page of GUESS.ARC"),
// in `noteLanguage`, the language of the answer.
// `offer`: the language the Guide offers to switch to, until the Visiteur answers.
type Entry = {
  question: string
  history: Exchange[]
  reply?: GuideReply | 'timeout' | 'failed'
  note?: string
  noteLanguage?: Language
  offer?: Language
}

// The answered exchanges of the conversation, oldest first: a question that timed out
// or failed is never sent as history.
function historyOf(entries: Entry[]): Exchange[] {
  return entries.flatMap(({ question, reply }) =>
    typeof reply === 'object' && reply.kind === 'answer' ? [{ question, answer: reply.text }] : [],
  )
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
export function Guide({ content, language, setLanguage, getContent, dark, setTheme }: GuideProps) {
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

  // The CV whose preview the Guide opened (Action openCv), until the Visiteur closes it.
  const [previewLanguage, setPreviewLanguage] = useState<Language>()
  // Shown when the Visiteur sends a question while the Guide is still answering.
  const [stillAnswering, setStillAnswering] = useState(false)

  const send = () => {
    if (waiting) {
      // Not sent, not cleared: the question waits in the field, and the panel says why.
      setStillAnswering(true)
      return
    }
    const asked = question.trim()
    if (!asked) return
    // The earlier answers, sent with the question for follow-ups.
    const history = historyOf(entries)
    setQuestion('')
    setEntries((current) => [...current, { question: asked, history }])
    void fetchReply(asked, history)
  }

  // Try again, after a timeout: the same question, with the conversation as it was when
  // it was first asked. The timeout makes way for "answering", so the button goes away.
  const retry = () => {
    const last = entries.at(-1)
    if (last?.reply !== 'timeout') return
    setEntries((current) => [
      ...current.slice(0, -1),
      { question: last.question, history: last.history },
    ])
    // The button is gone: the keyboard goes back to the field.
    questionField.current?.focus()
    void fetchReply(last.question, last.history)
  }

  // Asks the Worker, then puts what came back on the last entry, the one answering.
  const fetchReply = async (asked: string, history: Exchange[]) => {
    let reply: Entry['reply']
    try {
      reply = await askGuide(asked, history, language)
    } catch (error) {
      reply = error instanceof GuideTimeout ? 'timeout' : 'failed'
    }
    setStillAnswering(false)
    const action = typeof reply === 'object' && reply.kind === 'answer' ? reply.action : undefined
    // Switching the language changes every text on screen, the Guide's included: it waits
    // for the Visiteur to confirm. The other Actions run at once.
    const offer =
      action?.type === 'switchLanguage' && action.language !== language
        ? action.language
        : undefined
    // The note is written in the language the Guide answered in, so that it reads like
    // the answer above it (#27); the Langue d'affichage when the Worker did not say.
    const noteLanguage =
      (typeof reply === 'object' && reply.kind === 'answer' && reply.language) || language
    const note = action && !offer ? takeAction(action, getContent(noteLanguage)) : undefined
    // A function of the current state: the reply goes on the last entry, whatever
    // happened to the panel meanwhile.
    setEntries((current) => [
      ...current.slice(0, -1),
      { question: asked, history, reply, note, noteLanguage, offer },
    ])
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
  // `said`: the content of the language the note is written in.
  const takeAction = (action: GuideAction, said: Content): string | undefined => {
    const notes = said.ui.guide
    if (action.type === 'openProject') {
      const project = said.projects.find(({ id }) => id === action.projectId)
      if (!project) return undefined
      navigate(`/projects/${project.id}`)
      return notes.didOpen.replace('{project}', project.title)
    }
    if (action.type === 'goToSection') {
      const place = placeName(action.sectionId, said.ui)
      if (!place) return undefined
      const hash = `#${action.sectionId}`
      // Already at this address: the router would not move, so scroll here.
      if (location.pathname === '/' && location.hash === hash) {
        document.getElementById(action.sectionId)?.scrollIntoView()
      } else {
        navigate(`/${hash}`)
      }
      return notes.didGoTo.replace('{place}', place)
    }
    if (action.type === 'openCv') {
      // The preview opens over the page the Visiteur is on: no navigation.
      setPreviewLanguage(action.language)
      return notes.didOpenCv
    }
    if (action.type === 'setTheme') {
      if ((action.theme === 'dark') === dark) return notes.alreadyTheme[action.theme]
      setTheme(action.theme)
      return notes.didSetTheme[action.theme]
    }
    return undefined
  }

  const closeCv = () => {
    setPreviewLanguage(undefined)
    // Back to the Guide's field, so that the Visiteur can go on asking.
    questionField.current?.focus()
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
                <GuideMessage
                  entry={entry}
                  ui={content.ui}
                  // Only the last question can be tried again: the conversation stays in order.
                  onRetry={index === entries.length - 1 ? retry : undefined}
                />
                {entry.offer && (
                  <LanguageOffer
                    language={entry.offer}
                    labels={getContent(entry.offer).ui.guide.languageOffer}
                    onAnswer={(accept) => answerOffer(index, accept)}
                  />
                )}
                {entry.note && (
                  <p
                    lang={entry.noteLanguage}
                    className="text-xs font-semibold text-brand-600 dark:text-brand-300"
                  >
                    {entry.note}
                  </p>
                )}
              </div>
            ))}
          </div>
          {/* role="status": a screen reader reads the line out as soon as it appears. */}
          <p
            role="status"
            className={
              stillAnswering
                ? 'border-t border-slate-200 px-3 pt-2 text-xs text-slate-700 dark:border-white/10 dark:text-slate-300'
                : undefined
            }
          >
            {stillAnswering ? labels.stillAnswering : ''}
          </p>
          <form
            onSubmit={(event) => {
              event.preventDefault()
              send()
            }}
            className="flex gap-2 border-t border-slate-200 p-3 dark:border-white/10"
          >
            <input
              ref={questionField}
              type="text"
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              // While the Send button is disabled, the browser ignores Enter: the panel
              // catches it, to say that the Guide is still answering.
              onKeyDown={(event) => {
                if (event.key === 'Enter' && waiting) {
                  event.preventDefault()
                  send()
                }
              }}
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
      {/* Outside the panel: Escape closes the preview without closing the Guide. */}
      {previewLanguage && (
        <CvPreviewDialog
          cvs={content.contact.cvs}
          cvLanguage={previewLanguage}
          siteLanguage={language}
          labels={content.ui.contact}
          onClose={closeCv}
        />
      )}
    </div>
  )
}

// What the Guide said for one question.
const linkClass =
  'font-semibold text-link-600 hover:text-link-800 dark:text-link-400 dark:hover:text-link-300'

// `onRetry`: given when this question can be tried again after a timeout.
function GuideMessage({
  entry,
  ui,
  onRetry,
}: {
  entry: Entry
  ui: Content['ui']
  onRetry?: () => void
}) {
  const labels = ui.guide
  const { reply } = entry
  if (reply === undefined) {
    return <p className="text-slate-600 italic dark:text-slate-400">{labels.waiting}</p>
  }
  if (reply === 'failed') return <p>{labels.error}</p>
  if (reply === 'timeout') {
    return (
      <div className="flex flex-col items-start gap-2">
        <p>{labels.timeout}</p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="rounded-lg bg-brand-600 px-3 py-1.5 text-sm font-semibold text-white hover:bg-brand-700 dark:bg-brand-300 dark:text-slate-950 dark:hover:bg-brand-400"
          >
            {labels.retry}
          </button>
        )}
      </div>
    )
  }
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
  // `lang`: the language the Guide answered in, so a screen reader reads a French answer
  // with a French voice on the English site. Left out when the Worker did not say: the
  // answer then takes the page's language.
  return (
    <p lang={reply.language} className="whitespace-pre-line">
      {reply.text}
    </p>
  )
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
