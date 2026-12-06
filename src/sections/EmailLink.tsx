import { useState } from 'react'
import type { Contact } from '../content'

type EmailLinkProps = {
  email: Contact['email']
  // The text of the link until it is clicked: "E-mail".
  label: string
}

// The address is joined only when the Visiteur reaches for the link (pointer over it,
// keyboard focus, touch): robots reading the page source never see it. A click opens
// the mail app and shows the address, for a Visiteur who would rather copy it.
export function EmailLink({ email, label }: EmailLinkProps) {
  // 'hidden': nothing in the page; 'linked': the link works; 'shown': the address is visible.
  const [state, setState] = useState<'hidden' | 'linked' | 'shown'>('hidden')
  const address = `${email.user}@${email.domain}`
  const href = `mailto:${address}`
  const link = () => setState((current) => (current === 'hidden' ? 'linked' : current))

  return (
    <a
      // Until then, the link points to the footer itself.
      href={state === 'hidden' ? '#contact' : href}
      onPointerEnter={link}
      onFocus={link}
      onTouchStart={link}
      onClick={(event) => {
        // Set right away on the element, so this very click already opens the mail app.
        event.currentTarget.href = href
        setState('shown')
      }}
      className="font-semibold text-teal-700 hover:underline"
    >
      {state === 'shown' ? address : label}
    </a>
  )
}
