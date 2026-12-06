import { languages, type Language, type UiLabels } from '../content'

type LanguageSwitchProps = {
  labels: UiLabels['languageSwitch']
  language: Language
  onChange: (language: Language) => void
}

export function LanguageSwitch({ labels, language, onChange }: LanguageSwitchProps) {
  return (
    <div
      role="group"
      aria-label={labels.label}
      className="inline-flex overflow-hidden rounded-full border border-brand-600/40 text-xs font-semibold dark:border-brand-400/40"
    >
      {languages.map((option) => {
        const isCurrent = option === language
        return (
          <button
            key={option}
            type="button"
            lang={option}
            aria-pressed={isCurrent}
            onClick={() => onChange(option)}
            className={
              isCurrent
                ? 'bg-brand-600 px-3 py-1 text-white dark:bg-brand-400 dark:text-slate-950'
                : 'px-3 py-1 text-brand-700 hover:bg-brand-50 dark:text-brand-300 dark:hover:bg-white/5'
            }
          >
            {labels.options[option]}
          </button>
        )
      })}
    </div>
  )
}
