import type { Contact } from './types'
// Vite turns an imported PDF into its final URL. To replace a CV, replace its file
// (same name): nothing else to change.
import cvEn from './cv/CV_Maxime_Morotti_EN.pdf'
import cvFr from './cv/CV_Maxime_Morotti_FR.pdf'

// The same in both languages. No phone number here: it is only in the CV PDFs.
export const contact: Contact = {
  // Never write the address whole in this file (the content check refuses it).
  email: { user: 'morotti.maxime', domain: 'gmail.com' },
  linkedinUrl: 'https://www.linkedin.com/in/maxime-morotti-99363726b',
  githubUrl: 'https://github.com/MaximeMorotti',
  cvs: {
    en: { url: cvEn, fileName: 'CV_Maxime_Morotti_EN.pdf' },
    fr: { url: cvFr, fileName: 'CV_Maxime_Morotti_FR.pdf' },
  },
}
