import type { InputContract } from '@rajatweb/argent-core'
import { TextInput, type StyleProp, type TextInputProps, type ViewStyle } from 'react-native'
import { base } from '@rajatweb/tokens/native'
import { Field, fieldAccessibility, useControlStyle } from '../Field/Field'
import { useTheme } from '../theme'

export type InputProps = InputContract &
  Omit<TextInputProps, keyof InputContract | 'style' | 'editable'> & {
    style?: StyleProp<ViewStyle>
  }

export function Input({
  label,
  hint,
  error,
  required,
  disabled = false,
  size = 'md',
  onValueChange,
  onChangeText,
  style,
  ...rest
}: InputProps) {
  const { color, name } = useTheme()
  const control = useControlStyle(size, error, disabled)
  const height = base.size.control[size]
  return (
    <Field label={label} hint={hint} error={error} required={required} style={style}>
      <TextInput
        {...fieldAccessibility({ label, hint, error, required })}
        accessibilityState={{ disabled }}
        hitSlop={Math.max(0, Math.ceil((base.size.touch.min - height) / 2))}
        placeholderTextColor={color.text.muted}
        keyboardAppearance={name}
        {...rest}
        editable={!disabled}
        onChangeText={(text) => {
          onChangeText?.(text)
          onValueChange?.(text)
        }}
        style={control}
      />
    </Field>
  )
}
