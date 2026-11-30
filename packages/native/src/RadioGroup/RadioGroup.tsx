import type { RadioGroupContract } from '@rajatweb/argent-core'
import { base } from '@rajatweb/tokens/native'
import { View, type StyleProp, type ViewStyle } from 'react-native'
import { Choice, useIndicatorStyle } from '../Field/Choice'
import { Field, fieldAccessibility } from '../Field/Field'
import { useControlMetal } from '../metal/context'
import { controlSurface } from '../metal/surface'
import { useControllable } from '../useControllable'

export type RadioGroupProps = RadioGroupContract & { style?: StyleProp<ViewStyle> }

function Dot({ checked }: { checked: boolean }) {
  const metal = useControlMetal()
  return (
    <View style={[useIndicatorStyle(), { borderRadius: base.radius.full }]}>
      {checked && (
        <View style={[{ width: 18, height: 18, borderRadius: 9 }, controlSurface(metal)]} />
      )}
    </View>
  )
}

export function RadioGroup({
  label,
  hint,
  error,
  required,
  disabled = false,
  options,
  value: valueProp,
  defaultValue = '',
  onValueChange,
  style,
}: RadioGroupProps) {
  const [value, setValue] = useControllable(valueProp, defaultValue, onValueChange)
  return (
    <Field label={label} hint={hint} error={error} required={required} style={style}>
      <View
        accessibilityRole="radiogroup"
        {...fieldAccessibility({ label, hint, error, required })}
      >
        {options.map((option) => (
          <Choice
            key={option.value}
            role="radio"
            label={option.label}
            checked={option.value === value}
            disabled={disabled || option.disabled}
            onPress={() => setValue(option.value)}
            indicator={<Dot checked={option.value === value} />}
          />
        ))}
      </View>
    </Field>
  )
}
