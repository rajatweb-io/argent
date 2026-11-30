import { describe, expect, it } from 'vitest'
import { perimeter } from '../src/TimerRing/perimeter'
import { layoutPlates } from '../src/Salver/layout'
import { plateSurface } from '../src/metal/surface'

describe('layoutPlates', () => {
  it('uses two columns on a phone and fills gaps', () => {
    const { boxes, height } = layoutPlates({
      sizes: ['1x1', '2x1', '1x1'],
      width: 190,
      groove: 10,
      rowHeight: 100,
    })
    expect(boxes).toEqual([
      { x: 0, y: 0, width: 90, height: 100 },
      { x: 0, y: 110, width: 190, height: 100 },
      { x: 100, y: 0, width: 90, height: 100 },
    ])
    expect(height).toBe(210)
  })

  it('uses four columns on a tablet', () => {
    const { boxes } = layoutPlates({
      sizes: ['2x2', '2x1'],
      width: 790,
      groove: 10,
      rowHeight: 100,
    })
    expect(boxes[0]).toMatchObject({ width: 390, height: 210 })
    expect(boxes[1]).toMatchObject({ x: 400, y: 0 })
  })
})

describe('plateSurface', () => {
  const plate = { metal: 'sterling', finish: 'satin', texture: 0.5, patina: 0, x: 0, y: 0 } as const

  it('places the shine relative to the salver', () => {
    expect(plateSurface({ ...plate, x: 100, y: 50 }).backgroundImage).toContain('at -80px -42px')
  })

  it('adds layers only when they are used', () => {
    const layers = (p: Parameters<typeof plateSurface>[0]) =>
      plateSurface(p).backgroundImage.match(/(linear|radial)-gradient/g)!.length
    expect(layers(plate)).toBe(2)
    expect(layers({ ...plate, finish: 'mirror', patina: 1 })).toBe(4)
    expect(layers({ ...plate, metal: 'oxidised', patina: 1 })).toBe(2)
  })
})

describe('perimeter', () => {
  it('matches the outline for each corner shape', () => {
    expect(perimeter(100, 50, 0, 'round')).toBe(300)
    expect(perimeter(100, 50, 10, 'round')).toBeCloseTo(300 - 80 + 20 * Math.PI)
    expect(perimeter(100, 50, 10, 'chamfer')).toBeCloseTo(300 - 80 + 40 * Math.SQRT2)
    expect(perimeter(0, 0, 10, 'scoop')).toBe(0)
  })
})
