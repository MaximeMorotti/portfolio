import { LazyMotion, MotionConfig, domAnimation } from 'motion/react'
import * as m from 'motion/react-m'
import { useState, type ReactNode } from 'react'
import { useLocation } from 'react-router'

// The animations of the site, all made with Motion (the `motion` package).
//
// <LazyMotion features={domAnimation}> brings only the animation features the site
// uses (no drag, no layout animations), which keeps the page light. Inside it, `m.div`
// is a <div> that can animate; `strict` makes a heavier `motion.div` an error.
// The features come with the page, not downloaded apart: a page waiting for them
// would stay invisible.
//
// <MotionConfig reducedMotion="user">: when the Visiteur's system asks for less motion,
// Motion drops every movement (sliding, lifting, growing) and keeps the fades.
// Animations written in CSS follow the same rule with the `motion-safe:` and
// `motion-reduce:` classes (see index.css).
export function AnimationProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  )
}

// The curve of every movement of the site: fast at first, slowing down at the end.
const ease = [0.2, 0.7, 0.2, 1] as const

type RevealProps = {
  children: ReactNode
  // Seconds to wait before appearing: lets the cards of a grid come one after another.
  delay?: number
  className?: string
}

// Motion watches the screen with IntersectionObserver. A browser without it (an old
// one, or the simulated browser of the tests) shows the blocks at once.
const canWatchScreen = typeof IntersectionObserver !== 'undefined'

// Rises and fades in the first time it scrolls into view. `viewport.once`: it does not
// hide again when it leaves the screen; `amount`: the share of it that must be visible.
export function Reveal({ children, delay = 0, className }: RevealProps) {
  if (!canWatchScreen) return <div className={className}>{children}</div>
  return (
    <m.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.7, ease, delay }}
      className={className}
    >
      {children}
    </m.div>
  )
}

// Lifts a card a little under the mouse, with a spring (it overshoots slightly, then
// settles). No `whileTap`: Motion would make the block itself a stop of the Tab key,
// in front of the link it holds.
export function HoverLift({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <m.div
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={className}
    >
      {children}
    </m.div>
  )
}

// The change of page (home page ⇄ Fiche projet): the new page fades in. A fade only,
// without moving: the page scrolls to its #anchor (/#projects) as it appears, and a
// moving page would put the anchor in the wrong place.
// `key`: a new address gives a new block, so the animation plays again. The first page
// of a visit shows at once (`initial={false}`): no waiting for the site to appear.
export function PageTransition({ children }: { children: ReactNode }) {
  const { pathname } = useLocation()
  // Whether the Visiteur has left the first page yet. Setting the state while
  // drawing is allowed when it depends only on what is drawn: React draws again at once.
  const [firstPath] = useState(pathname)
  const [moved, setMoved] = useState(false)
  if (!moved && pathname !== firstPath) setMoved(true)
  return (
    <m.div
      key={pathname}
      initial={moved ? { opacity: 0 } : false}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, ease }}
    >
      {children}
    </m.div>
  )
}
