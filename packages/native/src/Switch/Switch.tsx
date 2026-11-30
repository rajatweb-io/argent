import type { SwitchContract } from '@rajatweb/argent-core'
import { base } from '@rajatweb/tokens/native'
import { useEffect, useState } from 'react'
import { Animated, type StyleProp, View, type ViewStyle } from 'react-native'
import { Choice } from '../Field/Choice'
import { useTheme } from '../theme'
import { useControllable } from '../useControllable'
import { useReducedMotion } from '../useReducedMotion'

export type SwitchProps = SwitchContract & { style?: StyleProp<ViewStyle>; testID?: string }

const TRAVEL = 18

export function Switch({
  checked: checkedProp,
  defaultChecked = false,
  onCheckedChange,
  ...rest
}: SwitchProps) {
  const { color, name } = useTheme()
  const reducedMotion = useReducedMotion()
  const [checked, setChecked] = useControllable(checkedProp, defaultChecked, onCheckedChange)
  const [position] = useState(() => new Animated.Value(checked ? TRAVEL : 0))

  useEffect(() => {
    const toValue = checked ? TRAVEL : 0
    if (reducedMotion) {
      position.setValue(toValue)
      return
    }
    const slide = Animated.timing(position, {
      toValue,
      duration: base.motion.duration.fast,
      useNativeDriver: true,
    })
    slide.start()
    return () => slide.stop()
  }, [checked, position, reducedMotion])

  return (
    <Choice
      {...rest}
      role="switch"
      checked={checked}
      onPress={() => setChecked(!checked)}
      indicator={
        <View
          style={{
            width: 44,
            height: 26,
            padding: 2,
            borderWidth: 1,
            borderRadius: base.radius.full,
            borderColor: checked ? 'transparent' : color.border.control,
            backgroundColor: checked ? color.text.primary : color.bg.surface,
          }}
        >
          {/* Marks "on" without relying on colour. */}
          {checked && (
            <View
              style={{
                position: 'absolute',
                top: 7,
                left: 9,
                width: 2,
                height: 10,
                borderRadius: 2,
                backgroundColor: name === 'dark' ? '#16181c' : '#ffffff',
              }}
            />
          )}
          <Animated.View
            style={{
              width: 20,
              height: 20,
              borderRadius: 10,
              backgroundColor: checked ? base.color.metal.gold.mid : color.text.muted,
              transform: [{ translateX: position }],
            }}
          />
        </View>
      }
    />
  )
}
