import { useCallback, useState } from 'react'
import { Document, Page, pdfjs } from 'react-pdf'

// pdf.js decodes the PDF in a worker (a script running beside the page, so the page
// stays responsive). `new URL(…, import.meta.url)` lets Vite give the worker file its final URL.
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url,
).toString()

type PdfViewerProps = {
  url: string
  // Shown while the PDF loads, or when it cannot be shown.
  loading: string
  error: string
}

// Draws every page of a PDF at the width of the window, on desktop as on mobile
// (where the browser's own PDF viewer is not reliable). Loaded only on demand (see CvPreview).
export function PdfViewer({ url, loading, error }: PdfViewerProps) {
  const [pageCount, setPageCount] = useState(0)
  // `useState<number>()`: a number, or `undefined` until the width is measured.
  const [width, setWidth] = useState<number>()

  // A ref callback runs when the element appears; the function it returns, when it
  // goes. ResizeObserver reports the width of the element each time it changes.
  // useCallback keeps the same function across renders, so it runs only once.
  const measure = useCallback((element: HTMLDivElement | null) => {
    if (!element) return
    const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry.contentRect.width)))
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={measure}>
      <Document
        file={url}
        onLoadSuccess={(pdf) => setPageCount(pdf.numPages)}
        loading={<p className="text-slate-500 dark:text-slate-400">{loading}</p>}
        error={<p className="text-slate-500 dark:text-slate-400">{error}</p>}
        className="flex flex-col gap-4"
      >
        {width !== undefined &&
          Array.from({ length: pageCount }, (_, index) => (
            <Page
              key={index}
              pageNumber={index + 1}
              width={width}
              // A preview only: no selectable text or clickable links over the drawing.
              renderTextLayer={false}
              renderAnnotationLayer={false}
              className="overflow-hidden rounded-lg shadow ring-1 ring-slate-200"
            />
          ))}
      </Document>
    </div>
  )
}
