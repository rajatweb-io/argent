import type { CheckboxContract } from '@rajatweb/argent-core'
import { View, type StyleProp, type ViewStyle } from 'react-native'
import { Choice, useIndicatorStyle } from '../Field/Choice'
import { useControlMetal } from '../metal/context'
import { controlSurface, metalShades } from '../metal/surface'
import { useControllable } from '../useControllable'

export type CheckboxProps = CheckboxContract & { style?: StyleProp<ViewStyle>; testID?: string }

export function Checkbox({
  checked: checkedProp,
  defaultChecked = false,
  onCheckedChange,
  ...rest
}: CheckboxProps) {
  const metal = useControlMetal()
  const [checked, setChecked] = useControllable(checkedProp, defaultChecked, onCheckedChange)
  const box = useIndicatorStyle()
  return (
    <Choice
      {...rest}
      role="checkbox"
      checked={checked}
      onPress={() => setChecked(!checked)}
      indicator={
        <View style={[box, { borderRadius: 8 }]}>
          {checked && (
            <View
              style={[
                {
                  width: 22,
                  height: 22,
                  borderRadius: 5,
                  alignItems: 'center',
                  justifyContent: 'center',
                },
                controlSurface(metal),
              ]}
            >
              <View
                style={{
                  width: 6,
                  height: 11,
                  marginTop: -3,
                  borderRightWidth: 2,
                  borderBottomWidth: 2,
                  borderColor: metalShades(metal).on,
                  transform: [{ rotate: '45deg' }],
                }}
              />
            </View>
          )}
        </View>
      }
    />
  )
}
