import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach } from 'vitest'

afterEach(() => {
  cleanup()
  // Each test starts as a first visit: no remembered Langue d'affichage.
  localStorage.clear()
})
