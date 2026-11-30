import type { SwitchContract } from '@rajatweb/argent-core'
import { base } from '@rajatweb/tokens/native'
import { useEffect, useState } from 'react'
import { Animated, type StyleProp, View, type ViewStyle } from 'react-native'
import { Choice } from '../Field/Choice'
import { useControlMetal } from '../metal/context'
import { controlSurface, wellSurface } from '../metal/surface'
import { useTheme } from '../theme'
import { useControllable } from '../useControllable'
import { useReducedMotion } from '../useReducedMotion'

export type SwitchProps = SwitchContract & { style?: StyleProp<ViewStyle>; testID?: string }

const TRAVEL = 24

export function Switch({
  checked: checkedProp,
  defaultChecked = false,
  onCheckedChange,
  ...rest
}: SwitchProps) {
  const { color } = useTheme()
  const metal = useControlMetal()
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
          style={[
            {
              width: 56,
              height: 32,
              padding: 2,
              borderWidth: base.border.thin,
              borderRadius: base.radius.full,
              borderColor: color.border.control,
            },
            wellSurface,
            checked && { backgroundColor: '#55698c' },
          ]}
        >
          {/* Marks "on" without relying on colour. */}
          {checked && (
            <View
              style={{
                position: 'absolute',
                top: 9,
                left: 12,
                width: 3,
                height: 12,
                borderRadius: 2,
                backgroundColor: '#ffffff',
              }}
            />
          )}
          <Animated.View
            style={[
              { width: 26, height: 26, borderRadius: 13, transform: [{ translateX: position }] },
              controlSurface(metal),
            ]}
          />
        </View>
      }
    />
  )
}
