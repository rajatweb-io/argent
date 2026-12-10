export type StepperSize = 'md' | 'lg'

/** Props that mean the same on web and React Native. */
export type NumberStepperContract = {
  /** Accessible name, for example "Weight". Also read before the unit. */
  label: string
  value?: number
  defaultValue?: number
  onValueChange?: (value: number) => void
  /** @default 1 */
  step?: number
  min?: number
  max?: number
  /** Shown after the number, for example "kg" or "reps". */
  unit?: string
  /** @default 'md' */
  size?: StepperSize
  disabled?: boolean
}

export const numberStepperDefaults = {
  step: 1,
  size: 'md',
  disabled: false,
} as const satisfies Partial<NumberStepperContract>

export type LoadUnit = 'kg' | 'lb'

/** What one logged set holds. Fields the exercise does not use are left out. */
export type SetValues = {
  weight?: number
  reps?: number
  seconds?: number
  rpe?: number | null
}

export type SetLoggerContract = {
  /** Which set this is, from 1. */
  setNumber: number
  /** How many sets are planned, when known. */
  targetSets?: number
  /** The plan, in words: "8–10 reps" or "30 s". */
  target?: string
  /** Shows a weight stepper in this unit. Leave out for bodyweight work. */
  loadUnit?: LoadUnit
  /** Counts seconds instead of reps. @default false */
  timed?: boolean
  /** Draft values when the app controls them. */
  values?: SetValues
  defaultValues?: SetValues
  onValuesChange?: (values: SetValues) => void
  /** The previous set, for "Same as last". */
  last?: SetValues
  /** Hides the RPE row. @default true */
  showRpe?: boolean
  /** Fired by the Log button and by a swipe right. */
  onLog: (values: SetValues) => void
  disabled?: boolean
}

export const setLoggerDefaults = {
  timed: false,
  showRpe: true,
  disabled: false,
} as const satisfies Partial<SetLoggerContract>

/** Step sizes for each field, the ones a gym actually uses. */
export const SET_STEPS = { kg: 2.5, lb: 5, reps: 1, seconds: 5 } as const

/** Text for the primary button: "Log set 3 of 4". */
export function logLabel(setNumber: number, targetSets?: number): string {
  return targetSets ? `Log set ${setNumber} of ${targetSets}` : `Log set ${setNumber}`
}

/** True when the last set differs from the draft, so "Same as last" has something to do. */
export function differsFromLast(draft: SetValues, last?: SetValues): boolean {
  if (!last) return false
  return (['weight', 'reps', 'seconds'] as const).some(
    (key) => last[key] !== undefined && last[key] !== draft[key],
  )
}
