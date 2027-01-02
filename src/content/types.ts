import type { Experience, ExperienceId, ExperienceText } from './experiences'
import type { GuidedLab, GuidedLabId, GuidedLabText } from './guidedLabs'
import type { Project, ProjectKind } from './projects'
import type { SkillGroup, SkillTexts } from './skills'

// One shared shape for both languages: TypeScript refuses an English or French
// content file that misses a field.
export type Language = 'en' | 'fr'

export const languages: readonly Language[] = ['en', 'fr']

// What the browser tab and search engines show: <title> and <meta name="description">.
export type PageMeta = {
  title: string
  description: string
}

// The header at the top of the home page. The photo file is the same in both
// languages (see index.ts): a locale file gives only its description.
export type ProfileText = {
  name: string
  title: string
  // One short line on the position Maxime is looking for (the badge above his name).
  lookingFor: string
  // The description of the photo, for screen readers.
  photoAlt: string
}

export type Profile = Omit<ProfileText, 'photoAlt'> & {
  photo: { src: string; alt: string }
}

// A key fact of the grey band under the home page header: "925 · TOEIC score".
export type Highlight = {
  id: string
  // The big text: "925", "Engineering degree".
  value: string
  label?: string
  // A second line; with `href`, the whole fact is a link and this line is coloured like one.
  detail?: string
  // A web address, or "#experience" for a section of the page.
  href?: string
}

// A diploma, newest first. `place` is optional (`?`): a line can leave it out.
export type Degree = {
  id: string
  title: string
  school: string
  place?: string
  // As written on the CV: "2022 – 2027".
  period: string
  // The average, the main courses…
  highlights: string[]
}

export type SpokenLanguage = {
  id: string
  name: string
  // "Native", "B2 · TOEIC 925/990"…
  level: string
}

export type Education = {
  degrees: Degree[]
  languages: SpokenLanguage[]
}

// An Engagement: volunteering, neither an Expérience nor a Projet vitrine.
export type Engagement = {
  id: string
  role: string
  organisation: string
  place?: string
  period: string
  description: string
}

export type Interest = {
  id: string
  name: string
  // "2nd dan black belt, competing since age 4"; nothing for a plain "Boxing".
  detail?: string
}

// How to reach Maxime, the same in both languages (see contact.ts).
export type Contact = {
  // The address in two parts, never written whole in the site files: the browser
  // joins them only when the Visiteur reaches for the link, so robots reading the
  // page source find nothing to collect. The CV PDFs do hold the address (and the
  // phone number), on purpose: the pages protect it, the downloaded CV gives it.
  email: { user: string; domain: string }
  linkedinUrl: string
  githubUrl: string
  // One CV per language, both offered whatever the Langue d'affichage.
  // fileName: the name the downloaded file gets.
  cvs: Record<Language, { url: string; fileName: string }>
}

// Interface labels (buttons, menus): translated like the rest of the content.
export type UiLabels = {
  // The bar at the top of every page.
  topBar: {
    // The title in the middle, a link to the top of the home page.
    title: string
    // The button that switches between the light and dark themes.
    darkTheme: string
    // The menu button of small screens, and the list of sections it opens.
    menu: string
    sections: string
    // The link a keyboard reaches first, which jumps over the bar to the content.
    skipToContent: string
  }
  home: {
    // The button of the header that leads to the Projects section.
    seeProjects: string
  }
  languageSwitch: {
    label: string
    // Record<Language, string>: an object with exactly one text per language ('en' and 'fr').
    options: Record<Language, string>
  }
  about: {
    heading: string
  }
  education: {
    heading: string
    // The heading of the spoken languages, inside the Formation section.
    languages: string
  }
  engagements: {
    heading: string
    // The shorter name of the section in the list of sections.
    navLabel: string
    engagements: string
    interests: string
  }
  experiences: {
    heading: string
    // The unit after a duration: "1 month", "5 months".
    month: string
    months: string
    // The link from an Expérience to its Fiche projet.
    projectLink: string
  }
  projects: {
    heading: string
    // The nature of a project as shown on its card: internship, Projet de semestre…
    kinds: Record<ProjectKind, string>
    context: string
    role: string
    // The Compétences of a Fiche projet; each one opens the other projects that use it.
    skills: string
    // The other tools of the project, which are not Compétences.
    stack: string
    result: string
    repository: string
    codeNotPublic: string
    backHome: string
    // The grey band of a Fiche projet: "6 skills".
    skillCount: string
    // Under a Compétence of a Fiche projet: the other proofs, or none.
    alsoProvenBy: string
    onlyHere: string
    // The links to the neighbouring Fiches, at the bottom.
    previous: string
    next: string
  }
  skills: {
    heading: string
    // One sentence telling the Visiteur to point at a Compétence to see its proofs.
    intro: string
    // Above the proofs of the chosen Compétence: "Proven by Python".
    provenBy: string
    // A Compétence on the CV that no project of the site proves yet.
    noProof: string
    // The nature of a proof that is not a Projet vitrine.
    experience: string
    guidedLab: string
  }
  // The footer, on every page, and the CV shortcut of the header.
  contact: {
    heading: string
    // The text of the e-mail link, until the Visiteur reaches for it.
    email: string
    linkedin: string
    github: string
    cvHeading: string
    // The name of each CV, by the language it is written in: "CV in English".
    cvs: Record<Language, string>
    preview: string
    download: string
    close: string
    // Shown in the preview window while the PDF loads, or when it cannot be shown.
    loading: string
    previewError: string
    // The button that opens the CV of the Langue d'affichage (header, side column).
    headerCv: string
    // The choice between the two CVs, inside the preview window.
    version: string
    // The orange warning shown when the chosen CV is not in the Langue d'affichage.
    languageWarning: string
  }
  // The Guide: the floating button and its panel, on every page.
  guide: {
    // The floating button that opens the panel.
    open: string
    // The heading of the panel, and its first line.
    title: string
    intro: string
    // The name of the question field, and of its send button.
    question: string
    send: string
    close: string
    // Shown while the answer comes.
    waiting: string
    // When the request fails: the rest of the site still works.
    error: string
    // When the Guide took too long (the Worker's time limit), and the button that sends
    // the same question again.
    timeout: string
    retry: string
    // When the Visiteur sends a question while the Guide is still answering: the
    // question stays in the field, to send once the answer has come.
    stillAnswering: string
    // When the day's free allowance is used up: the quota is reached, ask again tomorrow.
    // Then a link to the contact (`restingContact`), and the sections that also answer
    // (`restingMeanwhile`, then links to the sections).
    resting: string
    restingContact: string
    restingMeanwhile: string
    // The round "?" button beside the title, and the rules it shows on hover or click:
    // what the free, low-cost Guide can and cannot do. One string per rule.
    rulesButton: string
    rules: string[]
    // The line under the question field: what happens to a question (#17).
    notice: string
    // What the Guide says after a Guide Action. {place} and {project} are replaced by
    // the name of the section or of the project.
    didGoTo: string
    // The name of the header as a {place}: the top of the page, with the contact links.
    top: string
    didOpen: string
    // After the Guide opened the preview of a CV.
    didOpenCv: string
    // After the Guide switched the theme, and when the asked theme was already on.
    didSetTheme: { light: string; dark: string }
    alreadyTheme: { light: string; dark: string }
    // The offer to switch the Langue d'affichage, written in the language it offers
    // (the French file holds "Afficher le site en français ?").
    languageOffer: {
      question: string
      confirm: string
      keep: string
    }
  }
}

// What a locale file (locales/en.ts, locales/fr.ts) holds: everything but the
// Projets vitrine, which live in their own folders (see projects.ts), and the
// language-free data of the Expériences, Compétences and TP guidés (see
// experiences.ts, skills.ts, guidedLabs.ts).
export type LocaleContent = {
  meta: PageMeta
  profile: ProfileText
  // The About text, one paragraph per entry, in Maxime's own voice.
  about: string[]
  // The key facts of the grey band under the home page header.
  highlights: Highlight[]
  education: Education
  engagements: Engagement[]
  interests: Interest[]
  experiences: Record<ExperienceId, ExperienceText>
  skills: SkillTexts
  guidedLabs: Record<GuidedLabId, GuidedLabText>
  ui: UiLabels
}

// The content of one language, ready to display.
export type Content = Omit<LocaleContent, 'profile' | 'experiences' | 'skills' | 'guidedLabs'> & {
  profile: Profile
  experiences: Experience[]
  projects: Project[]
  // The Compétences by group, in display order.
  skills: SkillGroup[]
  guidedLabs: GuidedLab[]
  // Language-free (see contact.ts).
  contact: Contact
}
