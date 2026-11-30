export type TimerRingContract = {
  /** Accessible name, for example "Rest remaining". */
  label: string
  /** How much is left, 0 to 1. */
  value: number
  /** What a screen reader says for the value, for example "12 seconds left". */
  valueText?: string
  /** Hides the line while nothing is running. @default true */
  running?: boolean
}

export function clampProgress(value: number): number {
  return Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : 0
}
