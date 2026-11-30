import { describe, expect, it } from 'vitest'
import {
  controlMetal,
  metalDefaults,
  outlinePath,
  plateMetal,
  plateSpan,
  plateTheme,
  resolveMetal,
} from '../src/index'

describe('resolveMetal', () => {
  it('fills defaults, ignores undefined and unrelated props, and clamps', () => {
    expect(resolveMetal({})).toEqual(metalDefaults)
    expect(resolveMetal({ metal: undefined, ...({ theme: 'dark' } as object) })).toEqual(
      metalDefaults,
    )
    const wild = resolveMetal({
      cornerSize: 90,
      groove: -4,
      texture: 3,
      patina: -1,
      maker: ' ABCD ',
    })
    expect(wild).toMatchObject({ cornerSize: 28, groove: 0, texture: 1, patina: 0, maker: 'ABC' })
  })
})

describe('plates', () => {
  it.each([
    ['mixed', 'gold', 'oxidised', 'rose'],
    ['bright', 'gold', 'gold', 'rose'],
    ['dark', 'oxidised', 'oxidised', 'rose'],
  ] as const)('%s pairing', (pairing, base, contrast, accent) => {
    const settings = { metal: 'gold', pairing, accent: 'rose' } as const
    expect(plateMetal('base', settings)).toBe(base)
    expect(plateMetal('contrast', settings)).toBe(contrast)
    expect(plateMetal('accent', settings)).toBe(accent)
    expect(plateMetal('accent', { ...settings, accent: 'none' })).toBe(base)
  })

  it('gives controls the opposite metal and matching text theme', () => {
    expect(controlMetal('oxidised', 'gold')).toBe('gold')
    expect(controlMetal('sterling', 'gold')).toBe('oxidised')
    expect(plateTheme('oxidised')).toBe('dark')
    expect(plateTheme('rose')).toBe('light')
    expect(plateSpan('2x1')).toEqual({ columns: 2, rows: 1 })
  })
})

describe('outlinePath', () => {
  it('draws each corner shape as one closed path', () => {
    expect(outlinePath(0, 0, 100, 50, 10, 'round')).toMatch(/^M10 0H90a10 10 0 0 1 10 10.*z$/)
    expect(outlinePath(0, 0, 100, 50, 10, 'scoop')).toContain('a10 10 0 0 0 10 10')
    expect(outlinePath(0, 0, 100, 50, 10, 'chamfer')).not.toContain('a')
    expect(outlinePath(0, 0, 100, 50, 10, 'square')).toContain('a4 4')
    expect(outlinePath(0, 0, 20, 20, 99, 'round')).toContain('a10 10')
  })
})
