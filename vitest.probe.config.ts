import { defineConfig } from 'vitest/config'

// The Set of Probe Questions only (npm run probe:guide): the real model, by hand, before
// each Release. Separate from vite.config.ts so that `npm test` never runs it.
export default defineConfig({
  test: {
    globals: true,
    environment: 'node',
    include: ['worker/guide.probe.ts'],
    // The real model takes seconds per answer; one question at a time.
    testTimeout: 120_000,
    fileParallelism: false,
  },
})
