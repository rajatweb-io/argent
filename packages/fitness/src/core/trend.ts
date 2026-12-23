import type { MetricTone } from './dashboard'

/** One point on a trend: a stable key, a short label for the axis, the value. */
export type TrendPoint = {
  key: string
  /** Short axis text: "W1", "23 Nov". */
  label: string
  value: number
}

export type TrendChartContract = {
  /** Accessible name, for example "Weekly volume". */
  label: string
  /** Oldest first. Fewer than two points shows `emptyText`. */
  points: TrendPoint[]
  /** Shown after the values: "kg". */
  unit?: string
  /** @default 'accent' */
  tone?: MetricTone
  /** Height of the drawing in px. @default 120 */
  height?: number
  /** Format a value for the axis and the summary. @default rounds to one decimal */
  format?: (value: number) => string
  /** What to say with fewer than two points. @default 'Not enough data yet' */
  emptyText?: string
  /**
   * Which way is good, so the change line can be green or amber. Body weight is `either`:
   * the app does not know whether the client wants it up or down. @default 'up'
   */
  goal?: 'up' | 'down' | 'either'
}

export const trendChartDefaults = {
  tone: 'accent',
  height: 120,
  emptyText: 'Not enough data yet',
  goal: 'up',
} as const satisfies Partial<TrendChartContract>

/** One decimal at most, no trailing ".0", thousands grouped. */
export function formatTrendValue(value: number): string {
  const rounded = Math.round(value * 10) / 10
  return rounded.toLocaleString(undefined, { maximumFractionDigits: 1 })
}

/**
 * Axis bounds with a little headroom, so the line never touches the edges.
 * Flat data gets a band around it instead of a zero-height range.
 */
export function trendRange(values: number[]): { min: number; max: number } {
  if (values.length === 0) return { min: 0, max: 1 }
  let min = Math.min(...values)
  let max = Math.max(...values)
  if (min === max) {
    const pad = Math.abs(min) * 0.1 || 1
    return { min: min - pad, max: max + pad }
  }
  const pad = (max - min) * 0.12
  min -= pad
  max += pad
  // Volumes and weights are never negative; keep zero in sight when the data sits near it.
  if (min < 0 && Math.min(...values) >= 0) min = 0
  return { min, max }
}

export type TrendCoord = { x: number; y: number; point: TrendPoint }

/**
 * Pixel coordinates, the line and the area under it, for an SVG `width` by `height`
 * with `inset` kept clear on every side for dots and labels.
 */
export function trendGeometry(points: TrendPoint[], width: number, height: number, inset = 6) {
  const { min, max } = trendRange(points.map((p) => p.value))
  const innerW = Math.max(1, width - inset * 2)
  const innerH = Math.max(1, height - inset * 2)
  const span = max - min || 1
  const coords: TrendCoord[] = points.map((point, i) => ({
    x: inset + (points.length === 1 ? innerW / 2 : (i / (points.length - 1)) * innerW),
    y: inset + innerH - ((point.value - min) / span) * innerH,
    point,
  }))
  const line = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${round(c.x)} ${round(c.y)}`).join(' ')
  const head = coords[0]
  const tail = coords[coords.length - 1]
  const floor = round(height - inset)
  const area =
    head && tail && coords.length > 1
      ? `${line} L${round(tail.x)} ${floor} L${round(head.x)} ${floor} Z`
      : ''
  return { min, max, coords, line, area }
}

/** Words for a screen reader: "Weekly volume: 8 points, from 4,200 to 5,100 kg, latest 5,100 kg, up 21%". */
export function describeTrend(
  label: string,
  points: TrendPoint[],
  unit?: string,
  format = formatTrendValue,
): string {
  const head = points[0]
  const tail = points[points.length - 1]
  if (points.length < 2 || !head || !tail) return `${label}: not enough data yet`
  const first = head.value
  const last = tail.value
  const u = unit ? ` ${unit}` : ''
  const change =
    first === 0
      ? ''
      : `, ${last >= first ? 'up' : 'down'} ${Math.round((Math.abs(last - first) / Math.abs(first)) * 100)}%`
  return `${label}: ${points.length} points, from ${format(first)}${u} to ${format(last)}${u}, latest ${format(last)}${u}${change}`
}

/** Which labels to print under the line: first, last, and up to two evenly spaced between. */
export function trendLabelIndexes(count: number, most = 4): number[] {
  if (count <= most) return Array.from({ length: count }, (_, i) => i)
  const out = new Set<number>([0, count - 1])
  for (let i = 1; i < most - 1; i++) out.add(Math.round((i / (most - 1)) * (count - 1)))
  return [...out].sort((a, b) => a - b)
}

function round(n: number) {
  return Math.round(n * 10) / 10
}
