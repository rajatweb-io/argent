import type { ShadowLayer, Token } from './types.ts'

export type Rgba = { r: number; g: number; b: number; a: number }

export function parseHex(hex: string): Rgba {
  const match = /^#([0-9a-f]{6})([0-9a-f]{2})?$/i.exec(hex)
  if (!match) throw new Error(`Colours must be #rrggbb or #rrggbbaa, got "${hex}"`)
  const rgb = parseInt(match[1]!, 16)
  return {
    r: (rgb >> 16) & 255,
    g: (rgb >> 8) & 255,
    b: rgb & 255,
    a: match[2] === undefined ? 1 : parseInt(match[2], 16) / 255,
  }
}

/** Multiplies a colour's opacity by `alpha`, returning #rrggbbaa. */
export function withAlpha(hex: string, alpha: number): string {
  const { a } = parseHex(hex)
  const byte = Math.round(a * alpha * 255)
  return `${hex.slice(0, 7)}${byte.toString(16).padStart(2, '0')}`
}

/** Rem and px lengths as a plain number of px / points. */
export function toPx(value: string): number {
  const match = /^(-?\d*\.?\d+)(px|rem)?$/.exec(value)
  if (!match || (match[2] === undefined && Number(match[1]) !== 0)) {
    throw new Error(`Dimensions must be in px or rem, got "${value}"`)
  }
  return Number(match[1]) * (match[2] === 'rem' ? 16 : 1)
}

export function toMs(value: string): number {
  const match = /^(\d*\.?\d+)(ms|s)$/.exec(value)
  if (!match) throw new Error(`Durations must be in ms or s, got "${value}"`)
  return Number(match[1]) * (match[2] === 's' ? 1000 : 1)
}

export function layers(value: unknown): ShadowLayer[] {
  return (Array.isArray(value) ? value : [value]) as ShadowLayer[]
}

/** The token path inside `{a.b.c}`, or undefined when `value` is not a lone reference. */
export function referencePath(value: unknown): string[] | undefined {
  const match = typeof value === 'string' ? /^\{([^{}]+)\}$/.exec(value) : null
  return match?.[1]?.split('.')
}

/** Nests tokens by path; `leaf` turns each token into its output value. */
export function nest(tokens: Token[], leaf: (token: Token) => unknown): Record<string, unknown> {
  const root: Record<string, unknown> = {}
  for (const token of tokens) {
    let node = root
    for (const key of token.path.slice(0, -1)) {
      node = (node[key] ??= {}) as Record<string, unknown>
    }
    node[token.path.at(-1)!] = leaf(token)
  }
  return root
}
