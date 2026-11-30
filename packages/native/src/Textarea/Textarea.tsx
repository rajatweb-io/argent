import type { TextareaContract } from '@rajatweb/argent-core'
import { base } from '@rajatweb/tokens/native'
import { TextInput, type StyleProp, type TextInputProps, type ViewStyle } from 'react-native'
import { Field, fieldAccessibility, useControlStyle } from '../Field/Field'
import { useTheme } from '../theme'

export type TextareaProps = TextareaContract &
  Omit<TextInputProps, keyof TextareaContract | 'style' | 'editable' | 'multiline'> & {
    style?: StyleProp<ViewStyle>
  }

export function Textarea({
  label,
  hint,
  error,
  required,
  disabled = false,
  rows = 4,
  onValueChange,
  onChangeText,
  style,
  ...rest
}: TextareaProps) {
  const { color, name } = useTheme()
  const control = useControlStyle('md', error, disabled)
  const lineHeight = base.font.size.md * base.font.leading.normal
  return (
    <Field label={label} hint={hint} error={error} required={required} style={style}>
      <TextInput
        {...fieldAccessibility({ label, hint, error, required })}
        accessibilityState={{ disabled }}
        placeholderTextColor={color.text.muted}
        keyboardAppearance={name}
        {...rest}
        multiline
        editable={!disabled}
        onChangeText={(text) => {
          onChangeText?.(text)
          onValueChange?.(text)
        }}
        style={[
          control,
          {
            minHeight: rows * lineHeight + base.space[2] * 2,
            paddingVertical: base.space[2],
            textAlignVertical: 'top',
          },
        ]}
      />
    </Field>
  )
}
