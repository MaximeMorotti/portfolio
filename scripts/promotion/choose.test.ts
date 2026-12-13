import { choosePromotion, type PipelineRun } from './choose.ts'

// A run of the CI workflow on main, newest first in every list below.
const run = (number: number, deploy: PipelineRun['deploy']): PipelineRun => ({
  number,
  sha: `sha${number}`,
  deploy,
})

describe('choosePromotion', () => {
  it('takes the newest run when its deploy succeeded and it is not live', () => {
    const runs = [run(3, 'success'), run(2, 'success')]

    expect(choosePromotion(runs, 'sha2')).toEqual({ take: runs[0], skipped: [] })
  })

  it('skips a newest run whose deploy failed and takes the one before', () => {
    const runs = [run(3, 'failure'), run(2, 'success')]

    expect(choosePromotion(runs, 'sha1')).toEqual({
      take: runs[1],
      skipped: [{ run: runs[0], reason: 'deploy failed' }],
    })
  })

  it('skips a run whose deploy was skipped because a check failed', () => {
    const runs = [run(3, 'skipped'), run(2, 'success')]

    expect(choosePromotion(runs, 'sha1')).toEqual({
      take: runs[1],
      skipped: [{ run: runs[0], reason: 'no deploy: a check or the build failed' }],
    })
  })

  it('says the run to take is already live', () => {
    const runs = [run(3, 'failure'), run(2, 'success')]

    expect(choosePromotion(runs, 'sha2')).toEqual({
      alreadyLive: runs[1],
      skipped: [{ run: runs[0], reason: 'deploy failed' }],
    })
  })

  it('finds nothing to promote when no run passed staging', () => {
    const runs = [run(4, 'cancelled'), run(3, 'pending'), run(2, 'missing')]

    expect(choosePromotion(runs, undefined)).toEqual({
      none: true,
      skipped: [
        { run: runs[0], reason: 'deploy cancelled' },
        { run: runs[1], reason: 'deploy not finished' },
        { run: runs[2], reason: 'no deploy job in this run' },
      ],
    })
  })
})
