import { signalsFor } from './signals'

// The events the Worker sends to PostHog for one request (#17). signalsFor reads the
// request's headers as they arrived: a Visit id and an owner flag, or nothing.
const visitId = '3f2b8c1e-9a4d-4e7b-8c2a-1d5e6f7a8b9c'
const context = { language: 'en', version: 'c4dd3a2' } as const
const fromVisit = (headers: Record<string, string> = {}) =>
  new Headers({ 'X-Guide-Visit': visitId, ...headers })

describe('signalsFor', () => {
  it('counts an answer as one question of the Visit, with its language and version', () => {
    const events = signalsFor(fromVisit(), { kind: 'answer', text: 'At Recent Corp.' }, context)

    expect(events).toEqual([
      {
        event: 'guide_question',
        properties: {
          distinct_id: visitId,
          language: 'en',
          owner: false,
          version: 'c4dd3a2',
          $process_person_profile: false,
          $geoip_disable: true,
        },
      },
    ])
  })

  it('adds guide_resting when the daily allowance is used up', () => {
    const events = signalsFor(fromVisit(), { kind: 'resting' }, context)

    expect(events.map(({ event }) => event)).toEqual(['guide_question', 'guide_resting'])
    expect(events[1].properties.distinct_id).toBe(visitId)
  })

  it('adds guide_model_error with a short reason when the model fails', () => {
    const error = new TypeError('Workers AI: 5007 model not found\n    at run (index.js:12)')

    const events = signalsFor(fromVisit(), { kind: 'modelError', error }, context)

    expect(events.map(({ event }) => event)).toEqual(['guide_question', 'guide_model_error'])
    expect(events[1].properties.reason).toBe('TypeError: Workers AI: 5007 model not found')
    expect(events[0].properties).not.toHaveProperty('reason')
  })

  it('adds guide_timeout when the Guide did not answer within 30 seconds', () => {
    const events = signalsFor(fromVisit(), { kind: 'timeout' }, context)

    expect(events.map(({ event }) => event)).toEqual(['guide_question', 'guide_timeout'])
  })

  // An answer with nothing to read and nothing done (#27), counted like the other failures.
  it('adds guide_empty_answer, with the Visit, language, version and owner, when the Guide gave nothing', () => {
    const events = signalsFor(fromVisit({ 'X-Guide-Owner': '1' }), { kind: 'empty' }, context)

    expect(events.map(({ event }) => event)).toEqual(['guide_question', 'guide_empty_answer'])
    expect(events[1].properties).toEqual({
      distinct_id: visitId,
      language: 'en',
      owner: true,
      version: 'c4dd3a2',
      $process_person_profile: false,
      $geoip_disable: true,
    })
  })

  it('adds guide_action_refused with the action and the argument the model invented', () => {
    const events = signalsFor(
      fromVisit(),
      {
        kind: 'answer',
        text: 'Here is the project.',
        refusedAction: { name: 'openProject', argument: 'moon-base' },
      },
      context,
    )

    expect(events.map(({ event }) => event)).toEqual(['guide_question', 'guide_action_refused'])
    expect(events[1].properties).toMatchObject({ action: 'openProject', argument: 'moon-base' })
  })

  // Every kind of outcome, the answer text written so that a leak would show.
  const answer = 'SECRET-ANSWER-TEXT'
  const outcomes = [
    { kind: 'answer', text: answer },
    { kind: 'answer', text: answer, refusedAction: { name: 'openProject', argument: 'x' } },
    { kind: 'resting' },
    { kind: 'modelError', error: new Error('Model failed') },
    { kind: 'timeout' },
    { kind: 'empty' },
  ] as const

  it.each(outcomes)(
    'never sends the answer, and asks PostHog for no person nor location (%o)',
    (outcome) => {
      const events = signalsFor(fromVisit(), outcome, context)

      for (const { properties } of events) {
        expect(JSON.stringify(properties)).not.toContain(answer)
        expect(properties).toMatchObject({ $process_person_profile: false, $geoip_disable: true })
      }
    },
  )

  it("flags Maxime's own Visits as owner: true", () => {
    const events = signalsFor(fromVisit({ 'X-Guide-Owner': '1' }), { kind: 'resting' }, context)

    for (const { properties } of events) expect(properties.owner).toBe(true)
  })

  // A bot or a direct call to the API counts as one source, and a client cannot invent a
  // new id per request to look like many Visits.
  it.each([
    ['no Visit header', new Headers()],
    ['a Visit id not shaped like a UUID', new Headers({ 'X-Guide-Visit': 'visit-42' })],
  ])('sends the same events under guide-worker-no-visit for %s', (_, headers) => {
    const events = signalsFor(headers, { kind: 'resting' }, context)

    expect(events.map(({ event }) => event)).toEqual(['guide_question', 'guide_resting'])
    for (const { properties } of events) {
      expect(properties.distinct_id).toBe('guide-worker-no-visit')
    }
  })
})
