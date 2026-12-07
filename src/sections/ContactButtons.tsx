import type { Content, Language } from '../content'
import { CvPreviewButton } from './CvPreview'

// Links in sky blue, without arrows (Maxime's choice).
export const linkClass =
  'text-link-600 hover:text-link-800 dark:text-link-400 dark:hover:text-link-300'

// LinkedIn and GitHub, same addresses as on the CV (contact.ts).
export function SocialLinks({ content, className = '' }: { content: Content; className?: string }) {
  const labels = content.ui.contact
  return (
    <div className={`flex gap-3 text-sm font-semibold ${className}`}>
      <a href={content.contact.linkedinUrl} target="_blank" rel="noreferrer" className={linkClass}>
        {labels.linkedin}
      </a>
      <a href={content.contact.githubUrl} target="_blank" rel="noreferrer" className={linkClass}>
        {labels.github}
      </a>
    </div>
  )
}

// Opens the CV of the Langue d'affichage in the preview window (the other one is a
// click away there), then its download.
export function CvButton({
  content,
  language,
  className = '',
}: {
  content: Content
  language: Language
  className?: string
}) {
  return (
    <CvPreviewButton
      cvs={content.contact.cvs}
      cvLanguage={language}
      siteLanguage={language}
      labels={content.ui.contact}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-brand-600/20 transition motion-safe:hover:-translate-y-0.5 hover:bg-brand-700 dark:bg-brand-400 dark:text-slate-950 dark:hover:bg-brand-300 ${className}`}
    >
      {content.ui.contact.headerCv}
    </CvPreviewButton>
  )
}
