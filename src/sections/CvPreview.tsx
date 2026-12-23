import { lazy, Suspense, useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { languages, type Contact, type Language, type UiLabels } from '../content'

// lazy(): the PDF viewer (react-pdf and pdf.js, a heavy library) is downloaded only
// when a Visiteur opens a preview, so that the site itself loads fast. Until it
// arrives, <Suspense> shows its `fallback`.
const PdfViewer = lazy(() =>
  import('./PdfViewer').then((module) => ({ default: module.PdfViewer })),
)

// `Contact['cvs'][Language]` reads a type from inside another one: here, the type of
// one entry of `cvs` (a URL and a file name). Same for the labels of the footer.
type Cv = Contact['cvs'][Language]
type Labels = UiLabels['contact']

type CvPreviewButtonProps = {
  // Both CVs: the window lets the Visiteur switch from one to the other.
  cvs: Contact['cvs']
  // The CV shown first.
  cvLanguage: Language
  // The Langue d'affichage: picking the other CV shows a warning.
  siteLanguage: Language
  labels: Labels
  className?: string
  // What the button shows. `ReactNode`: anything React can display (text, elements…).
  children: ReactNode
}

// A button that opens a CV in a modal window: the preview, then the download.
export function CvPreviewButton({ children, className, ...dialogProps }: CvPreviewButtonProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {children}
      </button>
      {open && <CvPreviewDialog {...dialogProps} onClose={() => setOpen(false)} />}
    </>
  )
}

// `Omit<…, 'children' | 'className'>`: the same props as the button, minus those two.
type CvPreviewDialogProps = Omit<CvPreviewButtonProps, 'children' | 'className'> & {
  onClose: () => void
}

// The preview window itself, open as long as it is shown. The CV buttons open it, and
// so does the Guide (Action openCv): one window, whoever asks for it.
export function CvPreviewDialog({
  cvs,
  cvLanguage,
  siteLanguage,
  labels,
  onClose,
}: CvPreviewDialogProps) {
  // The CV shown: the one asked for at first, then the one the Visiteur picks.
  const [shown, setShown] = useState(cvLanguage)
  const cv = cvs[shown]
  const name = labels.cvs[shown]
  // useRef gives access to the <dialog> element itself, to call its showModal().
  const dialog = useRef<HTMLDialogElement>(null)
  // useId makes an id unique in the page: there can be several CV buttons.
  const titleId = useId()

  // The browser's modal window: the rest of the page cannot be reached until it is
  // closed, and Escape closes it. When it closes, focus goes back to the button that
  // opened it; opened by the Guide, `onClose` gives the keyboard back to its field.
  useEffect(() => {
    dialog.current?.showModal()
  }, [])

  // A click on the dimmed page around the window closes it, but only if the press
  // started there too: a text selection that ends outside the window keeps it open.
  // The position decides, since the dimmed page and the window are the same element.
  const pressedOutside = useRef(false)
  const isOutside = (event: React.MouseEvent<HTMLDialogElement>) => {
    const box = event.currentTarget.getBoundingClientRect()
    const { clientX: x, clientY: y } = event
    return x < box.left || x > box.right || y < box.top || y > box.bottom
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby={titleId}
      onClose={onClose}
      onPointerDown={(event) => {
        pressedOutside.current = isOutside(event)
      }}
      onClick={(event) => {
        if (pressedOutside.current && isOutside(event)) event.currentTarget.close()
        pressedOutside.current = false
      }}
      // `open:flex`: a column only once open (a closed <dialog> must stay hidden).
      // The buttons stay at the top; only the CV scrolls, so Close is always in view.
      className="m-auto max-h-[calc(100dvh-2rem)] w-[min(52rem,calc(100%-2rem))] flex-col gap-4 overflow-hidden rounded-2xl bg-white p-4 text-slate-700 shadow-2xl dark:bg-night dark:text-slate-300 backdrop:bg-slate-900/60 open:flex sm:p-6"
    >
      <div className="flex shrink-0 flex-wrap items-center gap-3">
        <h2 id={titleId} className="mr-auto text-xl font-bold text-slate-900 dark:text-white">
          {name}
        </h2>
        <CvDownloadLink
          cv={cv}
          name={name}
          labels={labels}
          className="rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700 dark:bg-brand-400 dark:text-slate-950 dark:hover:bg-brand-300"
        />
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold hover:bg-slate-100 dark:border-white/20 dark:hover:bg-white/10"
        >
          {labels.close}
        </button>
      </div>
      {/* The other version stays one click away; it is not in the Langue
          d'affichage, so a warning says so, without stopping the download. */}
      <div className="flex shrink-0 flex-wrap items-center gap-3">
        <div
          role="group"
          aria-label={labels.version}
          className="inline-flex overflow-hidden rounded-full border border-slate-300 text-sm font-semibold dark:border-white/20"
        >
          {languages.map((language) => (
            <button
              key={language}
              type="button"
              aria-pressed={language === shown}
              onClick={() => setShown(language)}
              className={
                language === shown
                  ? 'bg-slate-900 px-3 py-1 text-white dark:bg-white dark:text-slate-900'
                  : 'px-3 py-1 hover:bg-slate-100 dark:hover:bg-white/10'
              }
            >
              {labels.cvs[language]}
            </button>
          ))}
        </div>
        {shown !== siteLanguage && (
          <p className="rounded-lg bg-orange-50 px-3 py-1 text-sm text-orange-800 ring-1 ring-orange-200 dark:bg-orange-400/10 dark:text-orange-300 dark:ring-orange-400/30">
            {labels.languageWarning}
          </p>
        )}
      </div>
      <div className="min-h-0 overflow-y-auto">
        <Suspense fallback={<p className="text-slate-500 dark:text-slate-400">{labels.loading}</p>}>
          <PdfViewer
            key={cv.url}
            url={cv.url}
            loading={labels.loading}
            error={labels.previewError}
          />
        </Suspense>
      </div>
    </dialog>
  )
}

type CvDownloadLinkProps = {
  cv: Cv
  name: string
  labels: Labels
  className?: string
}

// "Download", with the name of the CV for screen readers: there are two of them.
export function CvDownloadLink({ cv, name, labels, className }: CvDownloadLinkProps) {
  return (
    <a href={cv.url} download={cv.fileName} className={className}>
      {labels.download} <span className="sr-only">{name}</span>
    </a>
  )
}
