import { IconButton, useTheme } from '@rajatweb/argent-native'
import { base } from '@rajatweb/tokens/native'
import { useEffect, useRef, useState } from 'react'
import { Pressable, Text, TextInput, View, type StyleProp, type ViewStyle } from 'react-native'
import {
  atBound,
  formatNumber,
  numberStepperDefaults,
  parseNumber,
  snap,
  stepPrecision,
  stepValue,
  useControllable,
  useHoldRepeat,
  type NumberStepperContract,
} from '../../core'

export type NumberStepperProps = NumberStepperContract & {
  style?: StyleProp<ViewStyle>
  testID?: string
}

const BUTTON = { md: base.size.control.lg, lg: 56 }
const DIGITS = { md: base.font.size['2xl'], lg: base.font.size['3xl'] }

/**
 * Minus, a big number, plus. Hold a button to repeat; tap the number to type it.
 * Every change is snapped to the step's precision so 2.5 kg steps stay exact.
 */
export function NumberStepper({
  label,
  value,
  defaultValue = 0,
  onValueChange,
  step = numberStepperDefaults.step,
  min,
  max,
  unit,
  size = numberStepperDefaults.size,
  disabled = numberStepperDefaults.disabled,
  style,
  testID,
}: NumberStepperProps) {
  const { color, fontFamily } = useTheme()
  const [current, setCurrent] = useControllable(value, defaultValue, onValueChange)
  const [typing, setTyping] = useState<string | null>(null)
  const bounds = { min, max, step }
  const pressedIn = useRef(false)
  // The hold timer reads the newest value, not the one it was started with.
  const latest = useRef(current)
  // Keeps up with a controlling parent that changed or refused the value.
  useEffect(() => {
    latest.current = current
  }, [current])
  // Repeats can outrun a render, so the newest value is kept here as well as in state.
  const change = (next: number) => {
    latest.current = next
    setCurrent(next)
  }
  const hold = useHoldRepeat((direction) => change(stepValue(latest.current, direction, bounds)))

  function commit() {
    if (typing !== null) {
      const parsed = parseNumber(typing)
      if (parsed !== null) change(snap(parsed, bounds))
    }
    setTyping(null)
  }

  const shown = formatNumber(current, step)
  const spoken = unit ? `${shown} ${unit}` : shown
  const buttonSize = BUTTON[size]

  const stepButton = (direction: 1 | -1) => (
    <IconButton
      label={`${direction > 0 ? 'Increase' : 'Decrease'} ${label}`}
      variant="outline"
      disabled={disabled || atBound(current, direction, bounds)}
      style={{ minHeight: buttonSize, width: buttonSize, borderRadius: base.radius.lg }}
      onPressIn={() => {
        pressedIn.current = true
        hold.start(direction)
      }}
      onPressOut={hold.stop}
      // Screen readers fire press without press-in; a finger already stepped on press-in.
      onPress={() => {
        if (!pressedIn.current) change(stepValue(latest.current, direction, bounds))
        pressedIn.current = false
      }}
      testID={testID ? `${testID}-${direction > 0 ? 'up' : 'down'}` : undefined}
    >
      {(tint) => (
        <Text
          style={{
            color: tint,
            fontSize: base.font.size.xl,
            fontWeight: base.font.weight.medium,
            lineHeight: base.font.size.xl + 4,
          }}
        >
          {direction > 0 ? '+' : '−'}
        </Text>
      )}
    </IconButton>
  )

  return (
    <View
      testID={testID}
      style={[
        {
          flexDirection: 'row',
          alignItems: 'center',
          gap: base.space[2],
          opacity: disabled ? 0.5 : 1,
        },
        style,
      ]}
    >
      {stepButton(-1)}
      {typing === null ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${label}: ${spoken}`}
          accessibilityHint="Double tap to type a value"
          accessibilityState={{ disabled }}
          disabled={disabled}
          onPress={() => setTyping(shown)}
          style={{
            flex: 1,
            minWidth: 0,
            minHeight: buttonSize,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            style={{
              color: color.text.primary,
              fontFamily,
              fontSize: DIGITS[size],
              fontWeight: base.font.weight.semibold,
              fontVariant: ['tabular-nums'],
            }}
          >
            {shown}
          </Text>
          {unit ? (
            <Text style={{ color: color.text.muted, fontFamily, fontSize: base.font.size.sm }}>
              {unit}
            </Text>
          ) : null}
        </Pressable>
      ) : (
        <TextInput
          accessibilityLabel={label}
          autoFocus
          selectTextOnFocus
          keyboardType={stepPrecision(step) > 0 ? 'decimal-pad' : 'number-pad'}
          returnKeyType="done"
          value={typing}
          onChangeText={setTyping}
          onBlur={commit}
          onSubmitEditing={commit}
          style={{
            flex: 1,
            minHeight: buttonSize,
            textAlign: 'center',
            color: color.text.primary,
            fontFamily,
            fontSize: DIGITS[size],
            fontWeight: base.font.weight.semibold,
            borderBottomWidth: base.border.thick,
            borderColor: color.accent.solid,
          }}
        />
      )}
      {stepButton(1)}
    </View>
  )
}
