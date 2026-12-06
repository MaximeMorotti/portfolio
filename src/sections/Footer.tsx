import { languages, type Contact, type UiLabels } from '../content'
import { CvDownloadLink, CvPreviewButton } from './CvPreview'
import { EmailLink } from './EmailLink'

type FooterProps = {
  contact: Contact
  labels: UiLabels['contact']
}

const linkClass = 'font-semibold text-teal-700 hover:underline'

// On every page: how to reach Maxime, and both CVs whatever the Langue d'affichage.
// No phone number and no form: the phone is only in the CV PDFs.
export function Footer({ contact, labels }: FooterProps) {
  return (
    <footer id="contact" className="border-t border-slate-200 bg-slate-50 px-6 py-12">
      <div className="mx-auto grid max-w-3xl gap-10 sm:grid-cols-2">
        <section aria-labelledby="contact-heading" className="flex flex-col gap-3">
          <h2 id="contact-heading" className="text-xl font-bold text-teal-900">
            {labels.heading}
          </h2>
          <ul className="flex flex-col gap-2">
            <li>
              <EmailLink email={contact.email} label={labels.email} />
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
          <h2 id="cv-heading" className="text-xl font-bold text-teal-900">
            {labels.cvHeading}
          </h2>
          <ul className="flex flex-col gap-2">
            {languages.map((language) => {
              const name = labels.cvs[language]
              return (
                <li key={language} className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <span className="text-slate-700">{name}</span>
                  <CvPreviewButton
                    cv={contact.cvs[language]}
                    name={name}
                    labels={labels}
                    className={linkClass}
                  >
                    {labels.preview} <span className="sr-only">{name}</span>
                  </CvPreviewButton>
                  <CvDownloadLink
                    cv={contact.cvs[language]}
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
