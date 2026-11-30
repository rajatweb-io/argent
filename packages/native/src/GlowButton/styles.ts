import type { GlowButtonVariant, Metal, Size } from '@rajatweb/argent-core'
import { base, type Theme } from '@rajatweb/tokens/native'
import { controlSurface, goldEdge, metalShades } from '../metal/surface'

const SIZES = {
  sm: {
    minHeight: base.size.control.sm,
    paddingHorizontal: base.space[4],
    gap: base.space[2],
    fontSize: base.font.size.sm,
  },
  md: {
    minHeight: base.size.control.md,
    paddingHorizontal: base.space[6],
    gap: base.space[2],
    fontSize: base.font.size.md,
  },
  lg: {
    minHeight: base.size.control.lg,
    paddingHorizontal: base.space[8],
    gap: base.space[3],
    fontSize: base.font.size.lg,
  },
} as const

export type GlowButtonStyleInput = {
  theme: Pick<Theme, 'color' | 'shadow'>
  variant: GlowButtonVariant
  size: Size
  pressed: boolean
  disabled: boolean
  fullWidth: boolean
  metal: Metal
}

/** Plain style objects, free of React Native imports so they can be unit tested. */
export function glowButtonStyles(input: GlowButtonStyleInput) {
  const { theme, variant, size, pressed, disabled, fullWidth, metal } = input
  const { accent, bg } = theme.color
  const { fontSize, minHeight, ...box } = SIZES[size]
  const solid = variant === 'solid'

  const fill = pressed ? bg.raised : bg.surface

  return {
    root: {
      alignSelf: fullWidth ? ('stretch' as const) : ('flex-start' as const),
      opacity: disabled ? 0.5 : 1,
      transform: [{ scale: pressed ? 0.98 : 1 }],
    },
    glow: {
      position: 'absolute' as const,
      top: 0,
      right: 0,
      bottom: 0,
      left: 0,
      borderRadius: base.radius.full,
      boxShadow: `${goldEdge}, 0px 0px 22px 2px ${base.color.ring.glow}80`,
    },
    surface: {
      ...box,
      minHeight,
      flexDirection: 'row' as const,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
      borderRadius: base.radius.full,
      borderWidth: base.border.thin,
      borderColor: base.color.ring.edge,
      backgroundColor: fill,
      ...(solid ? controlSurface(metal, pressed) : {}),
    },
    label: {
      color: solid ? metalShades(metal).on : accent.text,
      fontSize,
      fontWeight: base.font.weight.semibold,
    },
    /** Extends small buttons to the minimum touch target. */
    hitSlop: Math.max(0, Math.ceil((base.size.touch.min - minHeight) / 2)),
  }
}
