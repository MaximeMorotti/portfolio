import { languages, type Contact, type Language, type UiLabels } from '../content'
import { CvDownloadLink, CvPreviewButton } from './CvPreview'
import { EmailLink } from './EmailLink'

type FooterProps = {
  contact: Contact
  labels: UiLabels['contact']
  // The Langue d'affichage: the CV in the other language gets a warning.
  language: Language
}

// The validated style: links in sky blue, without arrows, light and dark themes.
const linkClass =
  'font-semibold text-link-600 hover:text-link-800 dark:text-link-400 dark:hover:text-link-300'
const headingClass =
  'text-sm font-semibold tracking-[0.2em] text-slate-900 uppercase dark:text-white'

// On every page: how to reach Maxime, and both CVs whatever the Langue d'affichage.
// No phone number and no form: the phone is only in the CV PDFs.
export function Footer({ contact, labels, language }: FooterProps) {
  return (
    <footer
      id="contact"
      className="border-t border-slate-200 bg-slate-50 text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300"
    >
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 sm:grid-cols-2 lg:w-4/5 lg:max-w-none lg:px-0">
        <section aria-labelledby="contact-heading" className="flex flex-col gap-3">
          <h2 id="contact-heading" className={headingClass}>
            {labels.heading}
          </h2>
          <ul className="flex flex-col gap-2">
            <li>
              <EmailLink email={contact.email} label={labels.email} className={linkClass} />
            </li>
            <li>
              <a href={contact.linkedinUrl} target="_blank" rel="noreferrer" className={linkClass}>
                {labels.linkedin}
              </a>
            </li>
            <li>
              <a href={contact.githubUrl} target="_blank" rel="noreferrer" className={linkClass}>
                {labels.github}
              </a>
            </li>
          </ul>
        </section>

        <section aria-labelledby="cv-heading" className="flex flex-col gap-3">
          <h2 id="cv-heading" className={headingClass}>
            {labels.cvHeading}
          </h2>
          <ul className="flex flex-col gap-2">
            {languages.map((cvLanguage) => {
              const name = labels.cvs[cvLanguage]
              return (
                <li key={cvLanguage} className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span>{name}</span>
                  <CvPreviewButton
                    cvs={contact.cvs}
                    cvLanguage={cvLanguage}
                    siteLanguage={language}
                    labels={labels}
                    className={linkClass}
                  >
                    {labels.preview} <span className="sr-only">{name}</span>
                  </CvPreviewButton>
                  <CvDownloadLink
                    cv={contact.cvs[cvLanguage]}
                    name={name}
                    labels={labels}
                    className={linkClass}
                  />
                </li>
              )
            })}
          </ul>
        </section>
      </div>
    </footer>
  )
}
