import { describe, expect, it } from 'vitest'
import { place } from '../src/place'

const window = { width: 400, height: 800 }
const box = { width: 200, height: 100 }

describe('place', () => {
  it('centres on the preferred side', () => {
    const anchor = { x: 150, y: 300, width: 100, height: 40 }
    expect(place(anchor, box, window, 'bottom')).toEqual({ top: 348, left: 100 })
    expect(place(anchor, box, window, 'top')).toEqual({ top: 192, left: 100 })
  })

  it('flips when there is no room', () => {
    expect(place({ x: 150, y: 740, width: 100, height: 40 }, box, window, 'bottom').top).toBe(632)
    expect(place({ x: 150, y: 40, width: 100, height: 40 }, box, window, 'top').top).toBe(88)
  })

  it('stays inside the screen', () => {
    expect(place({ x: 0, y: 300, width: 40, height: 40 }, box, window, 'bottom').left).toBe(16)
    expect(place({ x: 380, y: 300, width: 20, height: 40 }, box, window, 'bottom').left).toBe(184)
  })
})
