import type { CheckboxContract } from '@rajatweb/argent-core'
import { base } from '@rajatweb/tokens/native'
import { View, type StyleProp, type ViewStyle } from 'react-native'
import { Choice, useIndicatorStyle } from '../Field/Choice'
import { useTheme } from '../theme'
import { useControllable } from '../useControllable'

export type CheckboxProps = CheckboxContract & { style?: StyleProp<ViewStyle>; testID?: string }

export function Checkbox({
  checked: checkedProp,
  defaultChecked = false,
  onCheckedChange,
  ...rest
}: CheckboxProps) {
  const { color } = useTheme()
  const [checked, setChecked] = useControllable(checkedProp, defaultChecked, onCheckedChange)
  const box = useIndicatorStyle(checked)
  return (
    <Choice
      {...rest}
      role="checkbox"
      checked={checked}
      onPress={() => setChecked(!checked)}
      indicator={
        <View style={[box, { borderRadius: base.radius.sm }]}>
          {checked && (
            <View
              style={{
                width: 7,
                height: 12,
                marginTop: -3,
                borderRightWidth: 2,
                borderBottomWidth: 2,
                borderColor: color.accent.on,
                transform: [{ rotate: '45deg' }],
              }}
            />
          )}
        </View>
      }
    />
  )
}
