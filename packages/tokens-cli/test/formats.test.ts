import { describe, expect, it } from 'vitest'
import { cssName, formatCss } from '../src/formats/css.ts'
import { formatNative, formatTs } from '../src/formats/js.ts'
import { formatSwift, swiftName } from '../src/formats/swift.ts'
import type { Config, TokenSet } from '../src/types.ts'
import { toMs, toPx, withAlpha } from '../src/values.ts'

const config: Config = {
  prefix: 'x',
  swiftName: 'X',
  base: [],
  themes: {},
  defaultTheme: 'dark',
  auto: { scheme: 'light', theme: 'light' },
  outDir: 'dist',
  platforms: ['css', 'ts', 'native', 'swift'],
}

const shadow = [
  {
    color: '{color.glow}',
    offsetX: '0px',
    offsetY: '1px',
    blur: '2px',
    spread: '0px',
    inset: true,
  },
]
const theme = (accent: string): TokenSet['themes'][string] => [
  { path: ['color', 'accent'], type: 'color', value: accent, original: accent },
  {
    path: ['color', 'glow'],
    type: 'color',
    value: `${accent}80`,
    original: '{color.accent}',
    alpha: 0.5,
  },
  {
    path: ['shadow', 'glow'],
    type: 'shadow',
    value: [{ ...shadow[0], color: `${accent}80` }],
    original: shadow,
  },
]
const set: TokenSet = {
  base: [
    { path: ['size', 'md'], type: 'dimension', value: '1.5rem', original: '1.5rem' },
    { path: ['weight', 'bold'], type: 'fontWeight', value: 700, original: 700 },
    { path: ['time', 'fast'], type: 'duration', value: '0.2s', original: '0.2s' },
  ],
  themes: { dark: theme('#b8bcc4'), light: theme('#565d6b') },
}

describe('values', () => {
  it('converts units and rejects unknown ones', () => {
    expect(toPx('1.5rem')).toBe(24)
    expect(toPx('-4px')).toBe(-4)
    expect(toMs('0.2s')).toBe(200)
    expect(() => toPx('2em')).toThrow('px or rem')
    expect(() => toMs('2')).toThrow('ms or s')
  })

  it('multiplies alpha with any alpha already present', () => {
    expect(withAlpha('#ffffff', 0.5)).toBe('#ffffff80')
    expect(withAlpha('#ffffff80', 0.5)).toBe('#ffffff40')
  })
})

describe('css', () => {
  const css = formatCss(set, config)

  it('names variables in kebab case', () => {
    expect(cssName(['glass', 'fillHover'], 'x')).toBe('--x-glass-fill-hover')
  })

  it('keeps references live so one override cascades', () => {
    expect(css).toContain(
      '--x-color-glow: color-mix(in srgb, var(--x-color-accent) 50%, transparent);',
    )
    expect(css).toContain('--x-shadow-glow: inset 0px 1px 2px 0px var(--x-color-glow);')
  })

  it('writes the default, named and automatic themes', () => {
    expect(css).toContain(":root,\n[data-theme='dark'] {\n  color-scheme: dark;")
    expect(css).toContain("[data-theme='light'] {\n  color-scheme: light;")
    expect(css).toMatch(
      /prefers-color-scheme: light\) \{\n {2}:root:where\(:not\(\[data-theme\]\)\) \{/,
    )
  })
})

describe('js', () => {
  it('exposes CSS variable references for web', () => {
    expect(formatTs(set, config).js).toContain('"accent": "var(--x-color-accent)"')
  })

  it('gives React Native unitless values and literal font weights', () => {
    const { js, dts } = formatNative(set, config)
    expect(js).toContain('"md": 24')
    expect(js).toContain('"bold": "700"')
    expect(js).toContain('"fast": 200')
    expect(js).toContain('inset 0px 1px 2px 0px #b8bcc480')
    expect(js).not.toContain('var(')
    expect(dts).toContain("'700'")
  })
})

describe('swift', () => {
  it('names and converts values', () => {
    expect(swiftName(['glass', 'fillHover'])).toBe('glassFillHover')
    const swift = formatSwift(set, config)
    expect(swift).toContain('public static let sizeMd: CGFloat = 24')
    expect(swift).toContain('public static let timeFast: Double = 0.2')
    expect(swift).toContain('public static let light = Theme(')
  })
})
