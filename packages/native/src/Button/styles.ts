import type { ButtonVariant, Metal, Size } from '@rajatweb/argent-core'
import { base, type Theme } from '@rajatweb/tokens/native'
import { controlSurface, enamel, goldEdge, metalShades } from '../metal/surface'

const PADDING = { sm: base.space[3], md: base.space[4], lg: base.space[6] }
const FONT = { sm: base.font.size.sm, md: base.font.size.md, lg: base.font.size.lg }

export type ButtonStyleInput = {
  theme: Pick<Theme, 'color'>
  variant: ButtonVariant
  size: Size
  pressed: boolean
  disabled: boolean
  fullWidth?: boolean
  iconOnly?: boolean
  metal: Metal
}

export function buttonColors(
  { accent, border, text }: Theme['color'],
  variant: ButtonVariant,
  pressed: boolean,
  metal: Metal,
) {
  const clear = pressed ? accent.soft : 'transparent'
  switch (variant) {
    case 'solid':
      return {
        fill: metalShades(metal).mid,
        text: metalShades(metal).on,
        border: 'transparent',
      }
    case 'danger':
      return { fill: enamel.mid, text: enamel.on, border: 'transparent' }
    case 'outline':
      return { fill: clear, text: text.primary, border: border.control }
    case 'ghost':
      return { fill: clear, text: accent.text, border: 'transparent' }
  }
}

export function buttonStyles(input: ButtonStyleInput) {
  const { theme, variant, size, pressed, disabled, fullWidth, iconOnly, metal } = input
  const height = base.size.control[size]
  const colors = buttonColors(theme.color, variant, pressed, metal)
  return {
    root: {
      minHeight: height,
      width: iconOnly ? height : undefined,
      paddingHorizontal: iconOnly ? 0 : PADDING[size],
      gap: base.space[2],
      flexDirection: 'row' as const,
      alignItems: 'center' as const,
      justifyContent: 'center' as const,
      alignSelf: fullWidth ? ('stretch' as const) : ('flex-start' as const),
      borderRadius: base.radius.md,
      borderWidth: base.border.thin,
      borderColor: colors.border,
      backgroundColor: colors.fill,
      ...(variant === 'solid' || variant === 'danger'
        ? controlSurface(variant === 'danger' ? 'enamel' : metal, pressed)
        : { boxShadow: pressed ? goldEdge : undefined }),
      opacity: disabled ? 0.5 : 1,
    },
    label: { color: colors.text, fontSize: FONT[size], fontWeight: base.font.weight.semibold },
    /** Extends small buttons to the minimum touch target. */
    hitSlop: Math.max(0, Math.ceil((base.size.touch.min - height) / 2)),
  }
}
