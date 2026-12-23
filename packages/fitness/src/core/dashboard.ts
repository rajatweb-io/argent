/** Status colours a ring, tile or badge can take. `accent` is the app's accent metal. */
export type MetricTone = 'accent' | 'success' | 'info' | 'warning' | 'danger' | 'neutral'

export type ProgressRingContract = {
  /** Accessible name, for example "Sessions this week". */
  label: string
  /** 0 to 1. Values outside are clamped. */
  value: number
  /** The big text in the middle, for example "3". Leave out for a percentage. */
  valueText?: string
  /** Smaller text after the value, for example "/4". */
  valueSuffix?: string
  /** One line under the ring. */
  caption?: string
  /** Diameter in px. @default 104 */
  size?: number
  /** Stroke width in px. @default 10 */
  thickness?: number
  /** @default 'accent' */
  tone?: MetricTone
}

export const progressRingDefaults = {
  size: 104,
  thickness: 10,
  tone: 'accent',
} as const satisfies Partial<ProgressRingContract>

export type MetricTileContract = {
  /** What the number is, shown under it: "Volume this week". */
  label: string
  /** The number itself, already formatted. */
  value: string | number
  /** Shown small after the value: "kg". */
  unit?: string
  /** Colours the icon well and, with `emphasis`, the value. @default 'neutral' */
  tone?: MetricTone
  /** Colour the value too, not just the icon. @default false */
  emphasis?: boolean
  /** `lg` is the display size: one number the screen is about. @default 'md' */
  size?: 'md' | 'lg'
}

export const metricTileDefaults = {
  tone: 'neutral',
  emphasis: false,
  size: 'md',
} as const satisfies Partial<MetricTileContract>

export type WeekDayState = 'done' | 'planned' | 'missed' | 'booked' | 'rest'

export type WeekDay = {
  /** Stable id, usually the ISO date. */
  key: string
  /** Short day name: "Mon". */
  label: string
  state: WeekDayState
  today?: boolean
}

export type WeekStripContract = {
  /** Accessible name for the whole strip. */
  label: string
  days: WeekDay[]
  /** Which day is open, when the app lets the user pick one. */
  selected?: string
  onSelect?: (key: string) => void
}

export type SyncBadgeContract = {
  /** Events waiting in the outbox. */
  pending: number
  /** The last push failed, so the device is treated as offline. @default false */
  offline?: boolean
}

/** 0 to 1, with NaN treated as empty. */
export function clampRatio(value: number): number {
  if (Number.isNaN(value)) return 0
  return Math.min(1, Math.max(0, value))
}

/** Circumference and the dash that shows `value` of it. */
export function ringArc(size: number, thickness: number, value: number) {
  const radius = (size - thickness) / 2
  const length = 2 * Math.PI * radius
  return { radius, length, filled: clampRatio(value) * length }
}

/** "Synced", "2 to sync", "Offline · 2 to sync". */
export function syncText(pending: number, offline = false): string {
  const queue = pending === 0 ? '' : `${pending} to sync`
  if (offline) return queue ? `Offline · ${queue}` : 'Offline'
  return queue || 'Synced'
}

/** Words for a day in the strip, for a screen reader: "Thursday: today, planned". */
export function describeDay({ label, state, today }: WeekDay): string {
  const words: Record<WeekDayState, string> = {
    done: 'trained',
    planned: 'planned',
    missed: 'missed',
    booked: 'session booked',
    rest: 'rest day',
  }
  return `${label}: ${today ? 'today, ' : ''}${words[state]}`
}
