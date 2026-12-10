import { describe, expect, it } from 'vitest'
import {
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
