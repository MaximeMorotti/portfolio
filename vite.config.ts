/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// The commit SHA, passed in by the `build` job of the CI (BUILD_SHA); `dev` elsewhere.
const buildSha = process.env.BUILD_SHA || 'dev'

// Writes dist/version.json, read by the staging smoke test to check that the version
// answering on the preview URL is this commit and not an older one.
function versionStamp(): Plugin {
  return {
    name: 'version-stamp',
    apply: 'build',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'version.json',
        source: `${JSON.stringify({ sha: buildSha })}\n`,
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), versionStamp()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
  },
})
