/** Decimal places needed to show `step` exactly, so 2.5 kg steps never print 24.999999. */
export function stepPrecision(step: number): number {
  if (!Number.isFinite(step) || step <= 0) return 0
  const text = step.toString()
  const exponent = text.indexOf('e-')
  if (exponent >= 0) return Number(text.slice(exponent + 2))
  const point = text.indexOf('.')
  return point < 0 ? 0 : text.length - point - 1
}

export type Bounds = { min?: number; max?: number; step?: number }

/** Rounds to the step's precision and keeps the value between min and max. */
export function snap(value: number, { min, max, step = 1 }: Bounds): number {
  if (!Number.isFinite(value)) return min ?? 0
  const precision = stepPrecision(step)
  let next = Number(value.toFixed(precision))
  if (min !== undefined) next = Math.max(min, next)
  if (max !== undefined) next = Math.min(max, next)
  return next
}

/** One step up (direction 1) or down (direction -1), snapped. */
export function stepValue(value: number, direction: 1 | -1, bounds: Bounds): number {
  return snap(value + direction * (bounds.step ?? 1), bounds)
}

/** True when a step in that direction would change nothing. */
export function atBound(value: number, direction: 1 | -1, bounds: Bounds): boolean {
  return stepValue(value, direction, bounds) === value
}

/** Reads typed text; null when it is not a number. Accepts a comma as the decimal mark. */
export function parseNumber(text: string): number | null {
  const trimmed = text.trim().replace(',', '.')
  if (trimmed === '' || trimmed === '-' || trimmed === '.') return null
  const value = Number(trimmed)
  return Number.isFinite(value) ? value : null
}

/** Shows the value with only the decimals the step needs: 20 → "20", 22.5 → "22.5". */
export function formatNumber(value: number, step = 1): string {
  const precision = stepPrecision(step)
  const text = value.toFixed(precision)
  return precision > 0 ? text.replace(/\.?0+$/, '') : text
}

/** How long to hold before a stepper repeats, and the gap between repeats, in ms. */
export const HOLD = { delay: 400, interval: 100 } as const
