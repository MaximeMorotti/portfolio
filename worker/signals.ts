import type { Language } from '../src/content'
import type { GuideReply } from './guide'

// The Guide's production signals (#17): the PostHog events of one request, built by one
// pure function, `signalsFor`. It does no I/O: worker/index.ts sends what it returns.

// What happened to the request: the Guide's reply, the error the model threw (other than
// the allowance error, which is a `resting` reply), or no answer within 30 seconds.
export type Outcome = GuideReply | { kind: 'modelError'; error: unknown } | { kind: 'timeout' }

// A short name for an error: its class and the first line of its message, never the
// stack trace. Capped, so that a long provider message stays readable in PostHog.
function reasonOf(error: unknown): string {
  const text = error instanceof Error ? `${error.name}: ${error.message}` : String(error)
  return text.split('\n')[0].slice(0, 200)
}

// What the request's headers say: only `get` is used, so a real `Headers` fits.
type RequestHeaders = { get(name: string): string | null }

// The Visit id the page draws with crypto.randomUUID(). Anything else, or nothing, means
// "no Visit": all those requests go under one fixed name, so that they never count as
// many Visits.
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
const NO_VISIT = 'guide-worker-no-visit'

type SignalContext = { language: Language; version: string }

export type Signal = { event: string; properties: Record<string, string | boolean> }

export function signalsFor(
  headers: RequestHeaders,
  outcome: Outcome,
  { language, version }: SignalContext,
): Signal[] {
  const visit = headers.get('X-Guide-Visit')
  const properties = {
    distinct_id: visit && UUID.test(visit) ? visit : NO_VISIT,
    language,
    // Set by hand on Maxime's browsers (localStorage.guideOwner), so the dashboard can
    // leave his own questions out.
    owner: headers.get('X-Guide-Owner') === '1',
    version,
    $process_person_profile: false,
    $geoip_disable: true,
  }
  const events: Signal[] = [{ event: 'guide_question', properties }]
  if (outcome.kind === 'resting') events.push({ event: 'guide_resting', properties })
  if (outcome.kind === 'timeout') events.push({ event: 'guide_timeout', properties })
  if (outcome.kind === 'empty') events.push({ event: 'guide_empty_answer', properties })
  if (outcome.kind === 'answer' && outcome.refusedAction) {
    const { name, argument } = outcome.refusedAction
    events.push({
      event: 'guide_action_refused',
      properties: { ...properties, action: name, argument },
    })
  }
  if (outcome.kind === 'modelError') {
    events.push({
      event: 'guide_model_error',
      properties: { ...properties, reason: reasonOf(outcome.error) },
    })
  }
  return events
}
