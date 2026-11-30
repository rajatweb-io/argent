export type TokenType =
  | 'color'
  | 'dimension'
  | 'duration'
  | 'cubicBezier'
  | 'fontFamily'
  | 'fontWeight'
  | 'number'
  | 'shadow'

export type ShadowLayer = {
  color: string
  offsetX: string
  offsetY: string
  blur: string
  spread: string
  inset?: boolean
}

export type Token = {
  path: string[]
  type: TokenType
  /** Fully resolved value, with references and alpha applied. */
  value: unknown
  /** Value as written in the source, which may hold references. */
  original: unknown
  /** 0–1 opacity applied on top of the referenced colour. */
  alpha?: number
}

export type TokenSet = {
  base: Token[]
  themes: Record<string, Token[]>
}

export type Platform = 'css' | 'ts' | 'native' | 'swift'

export type Config = {
  /** CSS custom property prefix, without dashes. */
  prefix: string
  /** Name of the generated Swift enum and the stem of its file. */
  swiftName: string
  /** Token files shared by every theme. */
  base: string[]
  /** Token files per theme. Every theme must define the same tokens. */
  themes: Record<string, string[]>
  /** Theme used when nothing is selected. */
  defaultTheme: string
  /** Theme followed automatically for this system preference, if any. */
  auto?: { scheme: 'light' | 'dark'; theme: string }
  outDir: string
  platforms: Platform[]
}
