import { useEffect } from 'react'
import { useLocation } from 'react-router'

// The browser does not scroll by itself when React Router changes the page.
// After each change of address: go to the element named by the #anchor if there is
// one (e.g. /#projects, used by the Fiche projet's back link), otherwise to the top.
export function ScrollOnNavigate() {
  // useLocation gives the current address; the effect runs again when it changes.
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null
    if (target) target.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
