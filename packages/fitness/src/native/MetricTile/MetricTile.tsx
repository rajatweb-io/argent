import { Plate, useTheme } from '@rajatweb/argent-native'
import { base } from '@rajatweb/tokens/native'
import type { ReactNode } from 'react'
import { Text, View, type StyleProp, type ViewStyle } from 'react-native'
import { metricTileDefaults, type MetricTileContract } from '../../core'
import { useToneColor } from '../tone'

export type MetricTileProps = MetricTileContract & {
  /** A glyph in a tinted well, about 18 px. Takes the tone's colour from `color` if it reads it. */
  icon?: ReactNode
  /** Stack the icon over the number instead of beside it. @default 'row' */
  layout?: 'row' | 'column'
  style?: StyleProp<ViewStyle>
  testID?: string
}

/** One number on a plate: an icon well, the value with its unit, the label under it. */
export function MetricTile({
  label,
  value,
  unit,
  tone = metricTileDefaults.tone,
  emphasis = metricTileDefaults.emphasis,
  icon,
  layout = 'row',
  style,
  testID,
}: MetricTileProps) {
  const { color, fontFamily } = useTheme()
  const { solid, soft } = useToneColor(tone)
  const row = layout === 'row'
  return (
    <Plate
      label={`${label}: ${value}${unit ? ` ${unit}` : ''}`}
      style={[
        {
          padding: base.space[3],
          flexDirection: row ? 'row' : 'column',
          alignItems: row ? 'center' : 'flex-start',
          gap: base.space[3],
        },
        style,
      ]}
    >
      {icon ? (
        <View
          testID={testID ? `${testID}-icon` : undefined}
          style={{
            width: 36,
            height: 36,
            borderRadius: base.radius.md,
            backgroundColor: soft,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {icon}
        </View>
      ) : null}
      <View style={{ flexShrink: 1, gap: 2 }}>
        <Text
          numberOfLines={1}
          style={{
            color: emphasis ? solid : color.text.primary,
            fontFamily,
            fontSize: base.font.size.xl,
            fontWeight: base.font.weight.bold,
            lineHeight: base.font.size.xl * 1.2,
          }}
        >
          {value}
          {unit ? (
            <Text
              style={{
                color: color.text.muted,
                fontSize: base.font.size.xs,
                fontWeight: base.font.weight.medium,
              }}
            >
              {' '}
              {unit}
            </Text>
          ) : null}
        </Text>
        <Text
          numberOfLines={1}
          style={{ color: color.text.muted, fontFamily, fontSize: base.font.size.xs }}
        >
          {label}
        </Text>
      </View>
    </Plate>
  )
}
