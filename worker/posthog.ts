import type { Signal } from './signals'

// The PostHog sender (#17): posts the events of one request in one batch to the EU
// capture endpoint. Kept thin on purpose, and not tested: the events are built and
// tested in signals.ts; the sending is checked in production by the dashboard.
// A PostHog failure never reaches the Visiteur: it is written to the Worker's logs.
const BATCH_URL = 'https://eu.i.posthog.com/batch/'

export async function sendToPostHog(key: string, events: Signal[]): Promise<void> {
  if (events.length === 0) return
  const timestamp = new Date().toISOString()
  try {
    const response = await fetch(BATCH_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({
        api_key: key,
        batch: events.map((signal) => ({ ...signal, timestamp })),
      }),
    })
    if (!response.ok) console.error('PostHog refused the events', response.status)
  } catch (error) {
    console.error('PostHog could not be reached', error)
  }
}
