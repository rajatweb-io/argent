import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { loadTokens, readConfig } from '../../tokens-cli/src/index.ts'
import { parseHex } from '../../tokens-cli/src/values.ts'

const configFile = fileURLToPath(new URL('../tokens.config.json', import.meta.url))
const { base, themes } = await loadTokens(
  await readConfig(configFile),
  fileURLToPath(new URL('..', import.meta.url)),
)

function luminance(hex: string): number {
  const { r, g, b } = parseHex(hex)
  const [R, G, B] = [r, g, b].map((channel) => {
    const c = channel / 255
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }) as [number, number, number]
  return 0.2126 * R + 0.7152 * G + 0.0722 * B
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number]
  return (hi + 0.05) / (lo + 0.05)
}

const backgrounds = ['bg.canvas', 'bg.surface', 'bg.raised']
const onBackground = (tokens: string[], min: number) =>
  tokens.flatMap((fg) => backgrounds.map((bg) => [fg, bg, min] as const))

const pairs = [
  ...onBackground(
    [
      'text.primary',
      'text.secondary',
      'text.muted',
      'accent.text',
      'status.success',
      'status.warning',
      'status.danger',
      'status.info',
    ],
    4.5,
  ),
  ...onBackground(['border.control', 'focus.ring', 'accent.solid'], 3),
  ['accent.on', 'accent.solid', 4.5] as const,
  ['accent.on', 'accent.hover', 4.5] as const,
  ['accent.on', 'accent.active', 4.5] as const,
  ...['success', 'warning', 'danger', 'info'].map(
    (status) => ['status.on', `status.${status}`, 4.5] as const,
  ),
]

/** Paints a translucent colour over an opaque one. */
function over(top: string, bottom: string): string {
  const [t, b] = [parseHex(top), parseHex(bottom)]
  const mix = (x: number, y: number) =>
    Math.round(x * t.a + y * (1 - t.a))
      .toString(16)
      .padStart(2, '0')
  return `#${mix(t.r, b.r)}${mix(t.g, b.g)}${mix(t.b, b.b)}`
}

describe.each(Object.keys(themes))('%s theme contrast', (theme) => {
  const color = (path: string) =>
    String(themes[theme]!.find((t) => t.path.join('.') === `color.${path}`)!.value)

  it.each(pairs)('%s on %s is at least %d:1', (fg, bg, min) => {
    expect(contrast(color(fg), color(bg))).toBeGreaterThanOrEqual(min)
  })

  const soft = [
    ['accent.text', 'accent.soft'],
    ...['success', 'warning', 'danger', 'info'].map((x) => [`status.${x}`, `status.${x}Soft`]),
  ] as [string, string][]
  it.each(soft.flatMap(([fg, fill]) => backgrounds.map((bg) => [fg, fill, bg] as const)))(
    '%s on %s over %s is at least 4.5:1',
    (fg, fill, bg) => {
      expect(contrast(color(fg), over(color(fill), color(bg)))).toBeGreaterThanOrEqual(4.5)
    },
  )
})

describe('metal contrast', () => {
  const value = (path: string) =>
    String(base.find((t) => t.path.join('.') === `color.metal.${path}`)!.value)
  const metals = [...new Set(base.filter((t) => t.path[1] === 'metal').map((t) => t.path[2]!))]
  // At most 12% white, or 8% black texture plus 12% black patina, as the components draw them.
  const worst = ['#ffffff1f', '#00000030', '#00000000']

  it.each(metals.flatMap((metal) => ['hi', 'mid', 'lo'].map((shade) => [metal, shade] as const)))(
    'text on %s %s stays readable under any texture',
    (metal, shade) => {
      for (const layer of worst) {
        const fill = over(layer, value(`${metal}.${shade}`))
        expect(contrast(value(`${metal}.on`), fill)).toBeGreaterThanOrEqual(4.5)
      }
    },
  )
})
