/** Rate of perceived exertion, as lifters use it: 6 is easy, 10 is nothing left. */
export const RPE_SCALE = [6, 7, 8, 9, 10] as const

export type Rpe = (typeof RPE_SCALE)[number]

/** Reps in reserve at an RPE, which is how most clients understand the number. */
export function repsInReserve(rpe: number): number {
  return Math.max(0, Math.round(10 - rpe))
}

/** Plain words for a chip or a screen reader: "RPE 8, 2 reps left". */
export function describeRpe(rpe: number): string {
  const left = repsInReserve(rpe)
  if (left === 0) return `RPE ${rpe}, nothing left`
  return `RPE ${rpe}, ${left} ${left === 1 ? 'rep' : 'reps'} left`
}
