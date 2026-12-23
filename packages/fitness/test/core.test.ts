import { describe, expect, it } from 'vitest'
import { describeRest, formatClock, restProgress, restRemaining } from '../src/core/rest'
import {
  clampRatio,
  describeDay,
  describeTrend,
  formatTrendValue,
  ringArc,
  syncText,
  trendGeometry,
  trendLabelIndexes,
  trendRange,
  atBound,
  describeRpe,
  differsFromLast,
  formatNumber,
  logLabel,
  parseNumber,
  repsInReserve,
  snap,
  stepPrecision,
  stepValue,
} from '../src/core'

describe('steps', () => {
  it('reads the precision a step needs', () => {
    expect(stepPrecision(1)).toBe(0)
    expect(stepPrecision(2.5)).toBe(1)
    expect(stepPrecision(0.25)).toBe(2)
    expect(stepPrecision(1e-7)).toBe(7)
    expect(stepPrecision(0)).toBe(0)
  })

  it('never drifts through repeated 2.5 kg steps', () => {
    let weight = 20
    for (let i = 0; i < 100; i++) weight = stepValue(weight, 1, { step: 2.5 })
    expect(weight).toBe(270)
    for (let i = 0; i < 100; i++) weight = stepValue(weight, -1, { step: 2.5 })
    expect(weight).toBe(20)
  })

  it('stops at the bounds and says so', () => {
    const bounds = { min: 0, max: 10, step: 1 }
    expect(stepValue(10, 1, bounds)).toBe(10)
    expect(stepValue(0, -1, bounds)).toBe(0)
    expect(atBound(10, 1, bounds)).toBe(true)
    expect(atBound(9, 1, bounds)).toBe(false)
    expect(atBound(5, -1, {})).toBe(false)
  })

  it('snaps typed values to the step precision and bounds', () => {
    expect(snap(22.49, { step: 2.5 })).toBe(22.5)
    expect(snap(22.44, { step: 2.5 })).toBe(22.4)
    expect(snap(-3, { min: 0 })).toBe(0)
    expect(snap(Number.NaN, { min: 5 })).toBe(5)
  })

  it('parses what people type, including a comma', () => {
    expect(parseNumber(' 22,5 ')).toBe(22.5)
    expect(parseNumber('8')).toBe(8)
    expect(parseNumber('')).toBeNull()
    expect(parseNumber('-')).toBeNull()
    expect(parseNumber('abc')).toBeNull()
  })

  it('formats without trailing zeros', () => {
    expect(formatNumber(20, 2.5)).toBe('20')
    expect(formatNumber(22.5, 2.5)).toBe('22.5')
    expect(formatNumber(8, 1)).toBe('8')
    expect(formatNumber(7.9, 1)).toBe('8')
  })
})

describe('rpe', () => {
  it('maps RPE to reps in reserve, in words', () => {
    expect(repsInReserve(10)).toBe(0)
    expect(repsInReserve(8)).toBe(2)
    expect(describeRpe(10)).toBe('RPE 10, nothing left')
    expect(describeRpe(9)).toBe('RPE 9, 1 rep left')
    expect(describeRpe(6)).toBe('RPE 6, 4 reps left')
  })
})

describe('set logger', () => {
  it('names the log button', () => {
    expect(logLabel(3, 4)).toBe('Log set 3 of 4')
    expect(logLabel(5)).toBe('Log set 5')
  })

  it('knows when "same as last" has work to do', () => {
    expect(differsFromLast({ weight: 20, reps: 8 })).toBe(false)
    expect(differsFromLast({ weight: 20, reps: 8 }, { weight: 20, reps: 8, rpe: 7 })).toBe(false)
    expect(differsFromLast({ weight: 20, reps: 8 }, { weight: 22.5, reps: 8 })).toBe(true)
    expect(differsFromLast({ reps: 8 }, { weight: 22.5, reps: 8 })).toBe(true)
  })
})

describe('dashboard helpers', () => {
  it('clamps ratios and sizes the ring arc', () => {
    expect(clampRatio(-1)).toBe(0)
    expect(clampRatio(2)).toBe(1)
    expect(clampRatio(Number.NaN)).toBe(0)
    const arc = ringArc(104, 10, 0.5)
    expect(arc.radius).toBe(47)
    expect(arc.filled).toBeCloseTo(arc.length / 2)
  })

  it('says the sync state in words', () => {
    expect(syncText(0)).toBe('Synced')
    expect(syncText(2)).toBe('2 to sync')
    expect(syncText(0, true)).toBe('Offline')
    expect(syncText(3, true)).toBe('Offline · 3 to sync')
  })

  it('describes a day for a screen reader', () => {
    expect(describeDay({ key: '1', label: 'Thu', state: 'planned', today: true })).toBe(
      'Thu: today, planned',
    )
    expect(describeDay({ key: '2', label: 'Sat', state: 'booked' })).toBe('Sat: session booked')
  })
})

describe('trend', () => {
  const points = [4120, 4380, 4260, 5210].map((value, i) => ({
    key: `w${i}`,
    label: `W${i + 1}`,
    value,
  }))

  it('formats to one decimal with grouping', () => {
    expect(formatTrendValue(5210)).toBe('5,210')
    expect(formatTrendValue(80.75)).toBe('80.8')
    expect(formatTrendValue(81)).toBe('81')
  })

  it('pads the range and never drops below zero for positive data', () => {
    expect(trendRange([])).toEqual({ min: 0, max: 1 })
    expect(trendRange([80, 80])).toEqual({ min: 72, max: 88 })
    const r = trendRange([0, 10])
    expect(r.min).toBe(0)
    expect(r.max).toBeCloseTo(11.2)
  })

  it('places the first point left, the last right, the high at the top', () => {
    const g = trendGeometry(points, 200, 100, 10)
    const [first, , , last] = g.coords
    expect(first?.x).toBe(10)
    expect(last?.x).toBe(190)
    expect(last!.y).toBeLessThan(first!.y)
    expect(g.line.startsWith('M10 ')).toBe(true)
    expect(g.area.endsWith('Z')).toBe(true)
  })

  it('describes the trend and picks sparse labels', () => {
    expect(describeTrend('Weekly volume', points, 'kg')).toBe(
      'Weekly volume: 4 points, from 4,120 kg to 5,210 kg, latest 5,210 kg, up 26%',
    )
    expect(describeTrend('Weekly volume', points.slice(0, 1))).toBe(
      'Weekly volume: not enough data yet',
    )
    expect(trendLabelIndexes(3)).toEqual([0, 1, 2])
    expect(trendLabelIndexes(10)).toEqual([0, 3, 6, 9])
  })
})

describe('rest timer helpers', () => {
  it('counts whole seconds down and never below zero', () => {
    expect(restRemaining(10_000, 0)).toBe(10)
    expect(restRemaining(10_000, 9_100)).toBe(1)
    expect(restRemaining(10_000, 12_000)).toBe(0)
  })
  it('turns remaining into a 0 to 1 share of the rest', () => {
    expect(restProgress(45, 90)).toBe(0.5)
    expect(restProgress(120, 90)).toBe(1)
    expect(restProgress(10, 0)).toBe(0)
  })
  it('formats a clock', () => {
    expect(formatClock(90)).toBe('1:30')
    expect(formatClock(5)).toBe('0:05')
    expect(formatClock(725)).toBe('12:05')
  })
  it('describes the rest for a screen reader', () => {
    expect(describeRest(45, 90, 'Next: set 3 of 4')).toBe(
      'Rest, 45 seconds left of 90. Next: set 3 of 4.',
    )
    expect(describeRest(1, 90)).toBe('Rest, 1 second left of 90')
    expect(describeRest(0, 90)).toBe('Rest over')
  })
})
