import type { BadgeContract } from '@rajatweb/argent-core'
import { base } from '@rajatweb/tokens/native'
import { View, type StyleProp, type ViewStyle } from 'react-native'
import { Label } from '../Label'
import { useControlMetal } from '../metal/context'
import { controlSurface, metalShades } from '../metal/surface'
import { useTheme } from '../theme'

export type BadgeProps = BadgeContract & {
  children: string | number
  style?: StyleProp<ViewStyle>
}

export function Badge({ tone = 'neutral', variant = 'soft', children, style }: BadgeProps) {
  const { accent, status } = useTheme().color
  const metal = useControlMetal()
  const neutral = tone === 'neutral'
  const struck = neutral && variant === 'solid'
  const colors =
    variant === 'solid'
      ? {
          fill: neutral ? accent.solid : status[tone],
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
          borderRadius: base.radius.full,
          backgroundColor: colors.fill,
        },
        struck && [
          { paddingHorizontal: base.space[3], borderRadius: base.radius.sm },
          controlSurface(metal),
        ],
        style,
      ]}
    >
      <Label
        style={{
          color: colors.text,
          fontSize: base.font.size.xs,
          fontWeight: base.font.weight.semibold,
        }}
      >
        {children}
      </Label>
    </View>
  )
}
