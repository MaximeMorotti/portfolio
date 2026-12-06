import { lazy, Suspense, useEffect, useId, useRef, useState, type ReactNode } from 'react'
import type { Contact, Language, UiLabels } from '../content'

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
  cv: Cv
  // The name of the CV, title of the preview window: "CV in English".
  name: string
  labels: Labels
  className?: string
  // What the button shows. `ReactNode`: anything React can display (text, elements…).
  children: ReactNode
}

// A button that opens the CV in a modal window: the preview, then the download.
export function CvPreviewButton({ cv, name, labels, className, children }: CvPreviewButtonProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}>
        {children}
      </button>
      {open && <CvDialog cv={cv} name={name} labels={labels} onClose={() => setOpen(false)} />}
    </>
  )
}

type CvDialogProps = {
  cv: Cv
  name: string
  labels: Labels
  onClose: () => void
}

function CvDialog({ cv, name, labels, onClose }: CvDialogProps) {
  // useRef gives access to the <dialog> element itself, to call its showModal().
  const dialog = useRef<HTMLDialogElement>(null)
  // useId makes an id unique in the page: there can be several CV buttons.
  const titleId = useId()

  // The browser's modal window: the rest of the page cannot be reached until it is
  // closed, and Escape closes it. When it closes, focus goes back to the button.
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
      className="m-auto max-h-[calc(100dvh-2rem)] w-[min(52rem,calc(100%-2rem))] flex-col gap-4 overflow-hidden rounded-2xl bg-white p-4 text-slate-700 shadow-2xl dark:bg-[#0b1416] dark:text-slate-300 backdrop:bg-slate-900/60 open:flex sm:p-6"
    >
      <div className="flex shrink-0 flex-wrap items-center gap-3">
        <h2 id={titleId} className="mr-auto text-xl font-bold text-slate-900 dark:text-white">
          {name}
        </h2>
        <CvDownloadLink
          cv={cv}
          name={name}
          labels={labels}
          className="rounded-full bg-teal-600 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-700 dark:bg-teal-400 dark:text-slate-950 dark:hover:bg-teal-300"
        />
        <button
          type="button"
          onClick={() => dialog.current?.close()}
          className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold hover:bg-slate-100 dark:border-white/20 dark:hover:bg-white/10"
        >
          {labels.close}
        </button>
      </div>
      <div className="min-h-0 overflow-y-auto">
        <Suspense fallback={<p className="text-slate-500">{labels.loading}</p>}>
          <PdfViewer url={cv.url} loading={labels.loading} error={labels.previewError} />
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
