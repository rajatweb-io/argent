import type { BadgeContract } from '@rajatweb/argent-core'
import { base } from '@rajatweb/tokens/native'
import { View, type StyleProp, type ViewStyle } from 'react-native'
import { Label } from '../Label'
import { useControlMetal } from '../metal/context'
import { metalShades } from '../metal/surface'
import { useTheme } from '../theme'

export type BadgeProps = BadgeContract & {
  children: string | number
  style?: StyleProp<ViewStyle>
}

export function Badge({ tone = 'neutral', variant = 'soft', children, style }: BadgeProps) {
  const { accent, status } = useTheme().color
  const metal = useControlMetal()
  const neutral = tone === 'neutral'
  const colors =
    variant === 'solid'
      ? {
          fill: neutral ? metalShades(metal).mid : status[tone],
          text: neutral ? metalShades(metal).on : status.on,
        }
      : {
          fill: neutral ? accent.soft : status[`${tone}Soft`],
          text: neutral ? accent.text : status[tone],
        }
  return (
    <View
      style={[
        {
          alignSelf: 'flex-start',
          paddingVertical: 2,
          paddingHorizontal: base.space[2],
          borderRadius: 7,
          backgroundColor: colors.fill,
        },
        style,
      ]}
    >
      <Label
        style={{
          color: colors.text,
          fontSize: base.font.size.xs,
          fontWeight: base.font.weight.medium,
        }}
      >
        {children}
      </Label>
    </View>
  )
}
