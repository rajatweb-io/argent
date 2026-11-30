import type { SelectContract } from '@rajatweb/argent-core'
import { base } from '@rajatweb/tokens/native'
import { useState } from 'react'
import { Modal, Pressable, ScrollView, View, type StyleProp, type ViewStyle } from 'react-native'
import { Chevron } from '../Chevron'
import { Field, fieldAccessibility, useControlStyle } from '../Field/Field'
import { Label } from '../Label'
import { Surface } from '../metal/MetalSurface'
import { useTheme } from '../theme'
import { useControllable } from '../useControllable'

export type SelectProps = SelectContract & {
  /** Name of the area that closes the list. @default 'Close' */
  closeLabel?: string
  style?: StyleProp<ViewStyle>
}

/** Opens its options as a sheet from the bottom, where they are easy to reach. */
export function Select({
  label,
  hint,
  error,
  required,
  disabled = false,
  size = 'md',
  options,
  placeholder = 'Select…',
  value: valueProp,
  defaultValue = '',
  onValueChange,
  closeLabel = 'Close',
  style,
}: SelectProps) {
  const { color } = useTheme()
  const control = useControlStyle(size, error, disabled)
  const [value, setValue] = useControllable(valueProp, defaultValue, onValueChange)
  const [open, setOpen] = useState(false)
  const selected = options.find((option) => option.value === value)
  const close = () => setOpen(false)

  return (
    <Field label={label} hint={hint} error={error} required={required} style={style}>
      <Pressable
        accessibilityRole="combobox"
        {...fieldAccessibility({ label, hint, error, required })}
        accessibilityValue={{ text: selected?.label ?? placeholder }}
        accessibilityState={{ disabled, expanded: open }}
        hitSlop={Math.max(0, Math.ceil((base.size.touch.min - control.minHeight) / 2))}
        disabled={disabled}
        onPress={() => setOpen(true)}
        style={{
          minHeight: control.minHeight,
          paddingHorizontal: control.paddingHorizontal,
          borderWidth: control.borderWidth,
          borderColor: control.borderColor,
          borderRadius: control.borderRadius,
          backgroundColor: control.backgroundColor,
          boxShadow: control.boxShadow,
          opacity: control.opacity,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: base.space[3],
        }}
      >
        <Label
          numberOfLines={1}
          style={{
            flexShrink: 1,
            fontSize: control.fontSize,
            color: selected ? color.text.primary : color.text.muted,
          }}
        >
          {selected?.label ?? placeholder}
        </Label>
        <Chevron color={color.text.secondary} />
      </Pressable>
      <Modal visible={open} transparent animationType="fade" onRequestClose={close}>
        <View style={{ flex: 1, justifyContent: 'flex-end' }}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={closeLabel}
            onPress={close}
            style={{ position: 'absolute', inset: 0, backgroundColor: color.overlay }}
          />
          <Surface
            tone="base"
            style={{
              maxHeight: '70%',
              paddingTop: base.space[5],
              paddingHorizontal: base.space[4],
              paddingBottom: base.space[10],
              borderTopLeftRadius: base.radius.xl,
              borderTopRightRadius: base.radius.xl,
            }}
          >
            <Label
              accessibilityRole="header"
              style={{
                paddingHorizontal: base.space[3],
                paddingBottom: base.space[3],
                fontWeight: base.font.weight.semibold,
              }}
            >
              {label}
            </Label>
            <ScrollView>
              {options.map((option) => (
                <Pressable
                  key={option.value}
                  accessibilityRole="radio"
                  accessibilityLabel={option.label}
                  accessibilityState={{
                    checked: option.value === value,
                    disabled: Boolean(option.disabled),
                  }}
                  disabled={option.disabled}
                  onPress={() => {
                    setValue(option.value)
                    close()
                  }}
                  style={({ pressed }) => ({
                    minHeight: base.size.control.lg,
                    paddingHorizontal: base.space[3],
                    flexDirection: 'row',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderRadius: base.radius.md,
                    backgroundColor: pressed ? color.accent.soft : 'transparent',
                    opacity: option.disabled ? 0.5 : 1,
                  })}
                >
                  <Label>{option.label}</Label>
                  {option.value === value && <Label>✓</Label>}
                </Pressable>
              ))}
            </ScrollView>
          </Surface>
        </View>
      </Modal>
    </Field>
  )
}
