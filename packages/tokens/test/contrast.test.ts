import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { loadTokens, readConfig } from '../../tokens-cli/src/index.ts'
import { parseHex } from '../../tokens-cli/src/values.ts'

const configFile = fileURLToPath(new URL('../tokens.config.json', import.meta.url))
const { themes } = await loadTokens(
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

describe.each(Object.keys(themes))('%s theme contrast', (theme) => {
  const color = (path: string) =>
    String(themes[theme]!.find((t) => t.path.join('.') === `color.${path}`)!.value)

  it.each(pairs)('%s on %s is at least %d:1', (fg, bg, min) => {
    expect(contrast(color(fg), color(bg))).toBeGreaterThanOrEqual(min)
  })
})
