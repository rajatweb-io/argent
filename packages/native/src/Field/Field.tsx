import type { FieldContract } from '@rajatweb/argent-core'
import { base } from '@rajatweb/tokens/native'
import type { ReactNode } from 'react'
import { View, type StyleProp, type ViewStyle } from 'react-native'
import { Label } from '../Label'
import { wellSurface } from '../metal/surface'
import { useTheme } from '../theme'

type FieldProps = Pick<FieldContract, 'label' | 'hint' | 'error' | 'required'> & {
  children: ReactNode
  style?: StyleProp<ViewStyle>
}

/** What a screen reader hears for a control, as React Native cannot link elements. */
export function fieldAccessibility({
  label,
  hint,
  error,
  required,
}: Omit<FieldContract, 'disabled'>) {
  return {
    accessibilityLabel: required ? `${label}, required` : label,
    accessibilityHint: [error, hint].filter(Boolean).join('. ') || undefined,
  }
}

export function Field({ label, hint, error, required, children, style }: FieldProps) {
  const { color } = useTheme()
  return (
    <View style={[{ gap: base.space[2] }, style]}>
      <Label
        accessible={false}
        importantForAccessibility="no"
        style={{ fontSize: base.font.size.sm, fontWeight: base.font.weight.medium }}
      >
        {label}
        {required ? ' *' : ''}
      </Label>
      {children}
      {hint ? (
        <Label style={{ fontSize: base.font.size.sm, color: color.text.muted }}>{hint}</Label>
      ) : null}
      {error ? (
        <Label
          accessibilityLiveRegion="polite"
          style={{ fontSize: base.font.size.sm, color: color.status.danger }}
        >
          {error}
        </Label>
      ) : null}
    </View>
  )
}

export function useControlStyle(size: 'sm' | 'md' | 'lg', error?: string, disabled?: boolean) {
  const { color, fontFamily } = useTheme()
  return {
    minHeight: base.size.control[size],
    paddingHorizontal: size === 'lg' ? base.space[4] : base.space[3],
    borderWidth: base.border.thin,
    borderColor: error ? color.status.danger : color.border.control,
    borderRadius: base.radius.md,
    backgroundColor: color.bg.surface,
    boxShadow: wellSurface.boxShadow,
    color: color.text.primary,
    fontFamily,
    fontSize: base.font.size[size],
    opacity: disabled ? 0.5 : 1,
  }
}
