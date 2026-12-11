import { useTheme } from '@rajatweb/argent-native'
import { base } from '@rajatweb/tokens/native'
import { Text, View, type StyleProp, type ViewStyle } from 'react-native'
import Svg, { Circle } from 'react-native-svg'
import { clampRatio, progressRingDefaults, ringArc, type ProgressRingContract } from '../../core'
import { useToneColor } from '../tone'

export type ProgressRingProps = ProgressRingContract & {
  style?: StyleProp<ViewStyle>
  testID?: string
}

/** A round track that fills clockwise from the top, with the number in the middle. */
export function ProgressRing({
  label,
  value,
  valueText,
  valueSuffix,
  caption,
  size = progressRingDefaults.size,
  thickness = progressRingDefaults.thickness,
  tone = progressRingDefaults.tone,
  style,
  testID,
}: ProgressRingProps) {
  const { color, fontFamily } = useTheme()
  const { solid } = useToneColor(tone)
  const ratio = clampRatio(value)
  const { radius, length, filled } = ringArc(size, thickness, ratio)
  const centre = size / 2
  const shown = valueText ?? `${Math.round(ratio * 100)}%`
  const spoken = `${shown}${valueSuffix ?? ''}${caption ? `, ${caption}` : ''}`

  return (
    <View
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max: 100, now: Math.round(ratio * 100), text: spoken }}
      testID={testID}
      style={[{ alignItems: 'center', gap: base.space[2] }, style]}
    >
      <View style={{ width: size, height: size }}>
        <Svg width={size} height={size}>
          <Circle
            cx={centre}
            cy={centre}
            r={radius}
            fill="none"
            stroke={color.bg.surface}
            strokeWidth={thickness}
          />
          <Circle
            cx={centre}
            cy={centre}
            r={radius}
            fill="none"
            stroke={solid}
            strokeWidth={thickness}
            strokeLinecap="round"
            strokeDasharray={[filled, length * 2]}
            transform={`rotate(-90 ${centre} ${centre})`}
          />
        </Svg>
        <View
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            right: 0,
            bottom: 0,
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Text
            style={{
              color: color.text.primary,
              fontFamily,
              fontSize: size * 0.25,
              fontWeight: base.font.weight.bold,
              lineHeight: size * 0.28,
            }}
          >
            {shown}
            {valueSuffix ? (
              <Text
                style={{
                  color: color.text.muted,
                  fontSize: size * 0.135,
                  fontWeight: base.font.weight.medium,
                }}
              >
                {valueSuffix}
              </Text>
            ) : null}
          </Text>
        </View>
      </View>
      {caption ? (
        <Text
          style={{
            color: color.text.muted,
            fontFamily,
            fontSize: base.font.size.xs,
            textAlign: 'center',
          }}
        >
          {caption}
        </Text>
      ) : null}
    </View>
  )
}
