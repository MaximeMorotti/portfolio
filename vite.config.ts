/// <reference types="vitest/config" />
import { cloudflare } from '@cloudflare/vite-plugin'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// The commit SHA, passed in by the `build` job of the CI (BUILD_SHA); `dev` elsewhere.
const buildSha = process.env.BUILD_SHA || 'dev'

// Writes version.json next to the site, read by the staging smoke test to check that
// the version answering on the preview URL is this commit and not an older one.
function versionStamp(): Plugin {
  return {
    name: 'version-stamp',
    apply: 'build',
    // The site's files only, not the Worker's.
    applyToEnvironment: (environment) => environment.name === 'client',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'version.json',
        source: `${JSON.stringify({ sha: buildSha })}\n`,
      })
    },
  }
}

export default defineConfig(({ mode }) => ({
  // The same SHA inside the Worker's code: every PostHog event carries the version that
  // sent it (worker/index.ts, #17), so a fix can be followed from one version to the next.
  define: { __GUIDE_VERSION__: JSON.stringify(buildSha) },
  plugins: [
    react(),
    tailwindcss(),
    versionStamp(),
    // Builds and runs the Worker of the Guide (worker/, wrangler.jsonc) with the site:
    // `npm run dev` serves /api/guide too. Left out of the tests, which never reach a
    // Worker nor a model.
    // Workers AI has no local version: its binding calls Cloudflare, which needs a login.
    // `npm run dev` leaves it out (the Guide then says it could not answer);
    // `npm run dev:guide` (mode 'guide') uses the real model, after `npx wrangler login`.
    ...(process.env.VITEST ? [] : [cloudflare({ remoteBindings: mode === 'guide' })]),
  ],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
  },
}))
