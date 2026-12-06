import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// jsdom (the simulated browser of the tests) does not lay out pages, so it has no scrolling.
window.scrollTo = () => {}
Element.prototype.scrollIntoView = () => {}

afterEach(() => {
  cleanup()
  // Each test starts as a first visit: no remembered Langue d'affichage.
  localStorage.clear()
})
