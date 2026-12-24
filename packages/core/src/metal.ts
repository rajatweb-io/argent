import type { ThemeName } from './common'

/** Metals an app can be made of. */
export type BaseMetal = 'fine' | 'britannia' | 'sterling' | 'coin' | 'gold'

/** Every metal, including the plated and darkened ones, and the three enamel accents (coral, mint, sky). */
export type Metal = BaseMetal | 'oxidised' | 'vermeil' | 'rose' | 'coral' | 'mint' | 'sky'

export type Finish = 'satin' | 'brushed' | 'mirror'

export type Pairing = 'mixed' | 'bright' | 'dark'

export type Accent = 'rose' | 'vermeil' | 'coral' | 'mint' | 'sky' | 'none'

export type Corners = 'round' | 'square' | 'chamfer' | 'scoop'

export type MetalContract = {
  /** @default 'sterling' */
  metal?: BaseMetal
  /** @default 'satin' */
  finish?: Finish
  /** How light and dark plates are mixed. @default 'mixed' */
  pairing?: Pairing
  /** Plating for `tone="accent"`. @default 'vermeil' */
  accent?: Accent
  /** @default 'round' */
  corners?: Corners
  /** Corner size in px. @default 18 */
  cornerSize?: number
  /** Gap between plates in px. @default 12 */
  groove?: number
  /** Texture strength, 0 to 1. @default 0.5 */
  texture?: number
  /** Darkening towards the edges of light plates, 0 to 1. @default 0 */
  patina?: number
  /** Up to three letters for the hallmark. @default 'Ag' */
  maker?: string
}

export const metalDefaults = {
  metal: 'sterling',
  finish: 'satin',
  pairing: 'mixed',
  accent: 'vermeil',
  corners: 'round',
  cornerSize: 18,
  groove: 12,
  texture: 0.5,
  patina: 0,
  maker: 'Ag',
} as const satisfies Required<MetalContract>

export type MetalSettings = Required<MetalContract>

export function resolveMetal(props: MetalContract): MetalSettings {
  const given = Object.fromEntries(
    Object.entries(props).filter(([key, value]) => key in metalDefaults && value !== undefined),
  )
  const settings: MetalSettings = { ...metalDefaults, ...given }
  return {
    ...settings,
    cornerSize: clamp(settings.cornerSize, 0, 28),
    groove: clamp(settings.groove, 0, 32),
    texture: clamp(settings.texture, 0, 1),
    patina: clamp(settings.patina, 0, 1),
    maker: settings.maker.trim().slice(0, 3) || metalDefaults.maker,
  }
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

export type PlateTone = 'base' | 'contrast' | 'accent'

export function plateMetal(
  tone: PlateTone,
  { metal, pairing, accent }: Pick<MetalSettings, 'metal' | 'pairing' | 'accent'>,
): Metal {
  const base: Metal = pairing === 'dark' ? 'oxidised' : metal
  if (tone === 'accent') return accent === 'none' ? base : accent
  if (tone === 'contrast') return pairing === 'bright' ? metal : 'oxidised'
  return base
}

/** Controls take the opposite metal from the plate they sit on. */
export function controlMetal(plate: Metal, metal: BaseMetal): Metal {
  return plate === 'oxidised' ? metal : 'oxidised'
}

/** Theme whose text and field colours suit a plate. */
export function plateTheme(plate: Metal): ThemeName {
  return plate === 'oxidised' ? 'dark' : 'light'
}

/** Parts per thousand of the precious metal. */
export const FINENESS: Record<BaseMetal, number> = {
  fine: 999,
  britannia: 958,
  sterling: 925,
  coin: 900,
  gold: 750,
}

export type PlateSize = '1x1' | '2x1' | '2x2'

export function plateSpan(size: PlateSize): { columns: number; rows: number } {
  const [columns, rows] = size.split('x').map(Number) as [number, number]
  return { columns, rows }
}

/** Always say the status in words too. This only draws it. */
export type PlateStatus = 'idle' | 'done' | 'error'

export type PlateContract = {
  /** Accessible name of the plate. */
  label: string
  /** @default '1x1' */
  size?: PlateSize
  /** @default 'base' */
  tone?: PlateTone
  /** @default 'idle' */
  status?: PlateStatus
}

export type SalverContract = {
  /** Accessible name of the group of plates. */
  label: string
  /** Height of one row in px. @default 200 */
  rowHeight?: number
}

/** SVG path for a plate's edge, used for the ring, the status line and clipping. */
export function outlinePath(
  x: number,
  y: number,
  width: number,
  height: number,
  size: number,
  corners: Corners,
): string {
  const r = Math.max(
    0,
    Math.min(corners === 'square' ? Math.min(size, 4) : size, width / 2, height / 2),
  )
  const [right, bottom] = [x + width, y + height]
  if (corners === 'chamfer') {
    return `M${x + r} ${y}H${right - r}L${right} ${y + r}V${bottom - r}L${right - r} ${bottom}H${x + r}L${x} ${bottom - r}V${y + r}z`
  }
  const sweep = corners === 'scoop' ? 0 : 1
  const arc = (dx: number, dy: number) => `a${r} ${r} 0 0 ${sweep} ${dx} ${dy}`
  return `M${x + r} ${y}H${right - r}${arc(r, r)}V${bottom - r}${arc(-r, r)}H${x + r}${arc(-r, -r)}V${y + r}${arc(r, -r)}z`
}
