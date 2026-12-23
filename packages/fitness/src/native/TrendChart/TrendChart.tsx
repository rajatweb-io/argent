import { useTheme } from '@rajatweb/argent-native'
import { base } from '@rajatweb/tokens/native'
import { useState } from 'react'
import { Text, View, type LayoutChangeEvent, type StyleProp, type ViewStyle } from 'react-native'
import Svg, { Circle, Defs, Line, LinearGradient, Path, Stop } from 'react-native-svg'
import {
  describeTrend,
  formatTrendValue,
  trendChartDefaults,
  trendGeometry,
  trendLabelIndexes,
  type TrendChartContract,
} from '../../core'
import { useToneColor } from '../tone'

export type TrendChartProps = TrendChartContract & {
  style?: StyleProp<ViewStyle>
  testID?: string
}

/**
 * A line over a soft area, oldest on the left, the latest point marked. The high and low
 * sit at the right edge, a few dates under the line. One number is the point: the shape
 * says whether things are going the right way, the summary line says by how much.
 */
export function TrendChart({
  label,
  points,
  unit,
  tone = trendChartDefaults.tone,
  height = trendChartDefaults.height,
  format = formatTrendValue,
  emptyText = trendChartDefaults.emptyText,
  goal = trendChartDefaults.goal,
  style,
  testID,
}: TrendChartProps) {
  const { color, fontFamily } = useTheme()
  const { solid } = useToneColor(tone)
  const [width, setWidth] = useState(0)
  const onLayout = (e: LayoutChangeEvent) => setWidth(Math.round(e.nativeEvent.layout.width))
  const gradientId = `trend-${label.replace(/[^a-z0-9]/gi, '').toLowerCase()}`
  const spoken = describeTrend(label, points, unit, format)
  const muted = { color: color.text.muted, fontFamily, fontSize: base.font.size.xs }

  const first = points[0]
  const last = points[points.length - 1]
  if (points.length < 2 || !first || !last) {
    return (
      <View
        accessible
        accessibilityRole="image"
        accessibilityLabel={spoken}
        testID={testID}
        style={[{ height, justifyContent: 'center' }, style]}
      >
        <Text style={{ ...muted, textAlign: 'center' }}>{emptyText}</Text>
      </View>
    )
  }

  const geometry = width > 0 ? trendGeometry(points, width, height) : null
  const labels = trendLabelIndexes(points.length)
    .map((i) => points[i])
    .filter((p): p is NonNullable<typeof p> => p !== undefined)
  const hi = Math.max(...points.map((p) => p.value))
  const lo = Math.min(...points.map((p) => p.value))
  const up = last.value >= first.value
  const changeColor =
    goal === 'either' || last.value === first.value
      ? color.text.muted
      : (goal === 'up') === up
        ? color.status.success
        : color.status.warning

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel={spoken}
      testID={testID}
      style={[{ gap: base.space[1] }, style]}
    >
      <View
        style={{ flexDirection: 'row', alignItems: 'baseline', justifyContent: 'space-between' }}
      >
        <Text
          style={{
            color: color.text.primary,
            fontFamily,
            fontSize: base.font.size.lg,
            fontWeight: base.font.weight.bold,
          }}
        >
          {format(last.value)}
          {unit ? (
            <Text
              style={{
                color: color.text.muted,
                fontSize: base.font.size.sm,
                fontWeight: base.font.weight.medium,
              }}
            >
              {' '}
              {unit}
            </Text>
          ) : null}
        </Text>
        <Text style={{ ...muted, color: changeColor }}>
          {up ? '▲' : '▼'} {format(Math.abs(last.value - first.value))}
          {unit ? ` ${unit}` : ''} since {first.label}
        </Text>
      </View>
      <View onLayout={onLayout} style={{ height, flexDirection: 'row' }}>
        <View style={{ flex: 1 }}>
          {geometry && (
            <Svg width={width - 44} height={height}>
              <Defs>
                <LinearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                  <Stop offset="0" stopColor={solid} stopOpacity={0.35} />
                  <Stop offset="1" stopColor={solid} stopOpacity={0.02} />
                </LinearGradient>
              </Defs>
              <Line
                x1={0}
                x2={width - 44}
                y1={height - 6}
                y2={height - 6}
                stroke={color.border.subtle}
                strokeWidth={1}
              />
              <Path d={geometry.area} fill={`url(#${gradientId})`} />
              <Path
                d={geometry.line}
                fill="none"
                stroke={solid}
                strokeWidth={2}
                strokeLinejoin="round"
                strokeLinecap="round"
              />
              {geometry.coords.map((c, i) => (
                <Circle
                  key={c.point.key}
                  cx={c.x}
                  cy={c.y}
                  r={i === geometry.coords.length - 1 ? 4.5 : 2.5}
                  fill={i === geometry.coords.length - 1 ? solid : color.bg.canvas}
                  stroke={solid}
                  strokeWidth={1.5}
                />
              ))}
            </Svg>
          )}
        </View>
        <View
          style={{
            width: 44,
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            paddingVertical: 2,
          }}
        >
          <Text style={muted}>{format(hi)}</Text>
          <Text style={muted}>{format(lo)}</Text>
        </View>
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingRight: 44 }}>
        {labels.map((p) => (
          <Text key={p.key} style={muted}>
            {p.label}
          </Text>
        ))}
      </View>
    </View>
  )
}
