import { base } from '@rajatweb/tokens/native'
import type { ReactNode } from 'react'
import { Pressable, View, type PressableProps, type StyleProp, type ViewStyle } from 'react-native'
import { Label } from '../Label'
import { wellSurface } from '../metal/surface'
import { useTheme } from '../theme'

type ChoiceProps = {
  role: 'checkbox' | 'radio' | 'switch'
  label: string
  hint?: string
  checked: boolean
  disabled?: boolean
  onPress: () => void
  indicator: ReactNode
  style?: StyleProp<ViewStyle>
} & Pick<PressableProps, 'testID'>

/** A labelled row where the whole row is the touch target. */
export function Choice({
  role,
  label,
  hint,
  checked,
  disabled = false,
  onPress,
  indicator,
  style,
  testID,
}: ChoiceProps) {
  const { color } = useTheme()
  return (
    <Pressable
      testID={testID}
      accessibilityRole={role}
      accessibilityLabel={label}
      accessibilityHint={hint}
      accessibilityState={{ checked, disabled }}
      disabled={disabled}
      onPress={onPress}
      style={[
        {
          minHeight: base.size.touch.min,
          flexDirection: 'row',
          alignItems: 'center',
          gap: base.space[3],
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}
    >
      {indicator}
      <View style={{ flexShrink: 1 }}>
        <Label>{label}</Label>
        {hint ? (
          <Label style={{ fontSize: base.font.size.sm, color: color.text.muted }}>{hint}</Label>
        ) : null}
      </View>
    </Pressable>
  )
}

/** The milled recess a checkbox or radio sits in. */
export function useIndicatorStyle() {
  const { color } = useTheme()
  return {
    width: 28,
    height: 28,
    alignItems: 'center' as const,
    justifyContent: 'center' as const,
    borderWidth: base.border.thin,
    borderColor: color.border.control,
    ...wellSurface,
    backgroundColor: color.bg.surface,
  }
}
