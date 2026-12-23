/** Props that mean the same on web and React Native. */
export type RestTimerContract = {
  /** Accessible name. @default 'Rest' */
  label?: string
  /** Planned rest in seconds. */
  seconds: number
  /** When the rest began, epoch ms. @default now, when the timer mounts */
  startedAt?: number
  /** Seconds added by the extend button. @default 30 */
  extendBy?: number
  /** One line about what comes after, for example "Next: set 3 of 4 · 8–10 reps". */
  next?: string
  /** Called once when the clock reaches zero. */
  onDone?: () => void
  /** Called when the person skips the rest. */
  onSkip?: () => void
}

export const restTimerDefaults = { label: 'Rest', extendBy: 30 }

/** Whole seconds left, never below zero. */
export function restRemaining(endsAt: number, now: number): number {
  return Math.max(0, Math.ceil((endsAt - now) / 1000))
}

/** How much of the rest is still ahead, 0 to 1. */
export function restProgress(remaining: number, total: number): number {
  if (total <= 0) return 0
  return Math.min(1, Math.max(0, remaining / total))
}

/** "1:30", "0:45", "12:05". */
export function formatClock(seconds: number): string {
  const s = Math.max(0, Math.round(seconds))
  const m = Math.floor(s / 60)
  const r = s % 60
  return `${m}:${r < 10 ? '0' : ''}${r}`
}

/** What a screen reader hears: "Rest, 45 seconds left of 90. Next: set 3 of 4." */
export function describeRest(
  remaining: number,
  total: number,
  next?: string,
  label = restTimerDefaults.label,
): string {
  const head =
    remaining === 0
      ? `${label} over`
      : `${label}, ${remaining} second${remaining === 1 ? '' : 's'} left of ${total}`
  return next ? `${head}. ${next}.` : head
}
