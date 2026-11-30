import type { Size } from './common'

export type GlowButtonVariant = 'solid' | 'outline'

/** Props that mean the same thing on web and React Native. */
export type GlowButtonContract = {
  /** @default 'solid' */
  variant?: GlowButtonVariant
  /** @default 'md' */
  size?: Size
  /** Breathing glow. Stays still when the user prefers reduced motion. */
  pulse?: boolean
  /** Shows a spinner and ignores presses, keeping focus where it is. */
  loading?: boolean
  disabled?: boolean
  /** Fills the width of its container. */
  fullWidth?: boolean
}

export const glowButtonDefaults = {
  variant: 'solid',
  size: 'md',
  pulse: false,
  loading: false,
  disabled: false,
  fullWidth: false,
} as const satisfies Required<GlowButtonContract>
