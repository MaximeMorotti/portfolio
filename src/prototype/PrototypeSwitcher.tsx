// PROTOTYPE jetable : barre flottante pour passer d'une variante à l'autre (← → au clavier).
// N'apparaît qu'en développement (import.meta.env.DEV).
import { useEffect } from 'react'
import { useSearchParams } from 'react-router'

export function PrototypeSwitcher({ variants }: { variants: { key: string; name: string }[] }) {
  const [params, setParams] = useSearchParams()
  const current = params.get('variant') ?? variants[0].key
  const index = Math.max(
    0,
    variants.findIndex((variant) => variant.key === current),
  )

  const go = (step: number) => {
    const next = variants[(index + step + variants.length) % variants.length]
    setParams(next.key === variants[0].key ? {} : { variant: next.key }, { replace: true })
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement
      if (target.closest('input, textarea, [contenteditable]')) return
      if (event.key === 'ArrowLeft') go(-1)
      if (event.key === 'ArrowRight') go(1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-3 rounded-full bg-fuchsia-600 px-2 py-1.5 font-mono text-sm text-white shadow-2xl ring-2 ring-white">
      <button
        type="button"
        onClick={() => go(-1)}
        className="rounded-full px-2 hover:bg-white/20"
        aria-label="Variante précédente"
      >
        ←
      </button>
      <span className="whitespace-nowrap">
        PROTOTYPE · {variants[index].key} ({variants[index].name})
      </span>
      <button
        type="button"
        onClick={() => go(1)}
        className="rounded-full px-2 hover:bg-white/20"
        aria-label="Variante suivante"
      >
        →
      </button>
    </div>
  )
}
