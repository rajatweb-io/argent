import type { ButtonVariant, Size } from '@rajatweb/argent-core'
import { base, type Theme } from '@rajatweb/tokens/native'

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
}

export function buttonColors(
  { accent, border, status, text }: Theme['color'],
  variant: ButtonVariant,
  pressed: boolean,
) {
  const clear = pressed ? accent.soft : 'transparent'
  switch (variant) {
    case 'solid':
      return {
        fill: pressed ? accent.active : accent.solid,
        text: accent.on,
        border: 'transparent',
      }
    case 'danger':
      return { fill: status.danger, text: status.on, border: 'transparent' }
    case 'outline':
      return { fill: clear, text: text.primary, border: border.control }
    case 'ghost':
      return { fill: clear, text: accent.text, border: 'transparent' }
  }
}

export function buttonStyles(input: ButtonStyleInput) {
  const { theme, variant, size, pressed, disabled, fullWidth, iconOnly } = input
  const height = base.size.control[size]
  const colors = buttonColors(theme.color, variant, pressed)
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
      opacity: disabled ? 0.5 : pressed && variant === 'danger' ? 0.85 : 1,
    },
    label: { color: colors.text, fontSize: FONT[size], fontWeight: base.font.weight.semibold },
    /** Extends small buttons to the minimum touch target. */
    hitSlop: Math.max(0, Math.ceil((base.size.touch.min - height) / 2)),
  }
}
