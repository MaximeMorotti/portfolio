import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

// jsdom (the simulated browser of the tests) does not lay out pages, so it has no scrolling.
window.scrollTo = () => {}
Element.prototype.scrollIntoView = () => {}

// jsdom knows the <dialog> element but cannot open it as a modal window. This does
// what a browser does: showModal() opens it, close() closes it and sends `close`,
// and the Escape key closes the open one.
HTMLDialogElement.prototype.showModal = function () {
  this.open = true
}
HTMLDialogElement.prototype.close = function () {
  if (!this.open) return
  this.open = false
  this.dispatchEvent(new Event('close'))
}
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') document.querySelector<HTMLDialogElement>('dialog[open]')?.close()
})

afterEach(() => {
  cleanup()
  // Each test starts as a first visit in a new tab: no remembered Langue d'affichage,
  // no Visit id yet.
  localStorage.clear()
  sessionStorage.clear()
})
