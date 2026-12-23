import { useTheme } from '@rajatweb/argent-native'
import { base } from '@rajatweb/tokens/native'
import { Pressable, Text, View, type StyleProp, type ViewStyle } from 'react-native'
import { describeDay, type WeekDayState, type WeekStripContract } from '../../core'
import { useToneColor } from '../tone'

export type WeekStripProps = WeekStripContract & {
  style?: StyleProp<ViewStyle>
  testID?: string
}

const TONE: Record<WeekDayState, 'success' | 'accent' | 'danger' | 'info' | 'neutral'> = {
  done: 'success',
  planned: 'accent',
  missed: 'danger',
  booked: 'info',
  rest: 'neutral',
}

/** Seven small tiles, one dot each: trained, planned, missed, booked or rest. Today has the accent edge. */
export function WeekStrip({ label, days, selected, onSelect, style, testID }: WeekStripProps) {
  const { color, fontFamily } = useTheme()
  const trained = useToneColor('success')
  const tones = {
    success: trained.solid,
    accent: useToneColor('accent').solid,
    danger: useToneColor('danger').solid,
    info: useToneColor('info').solid,
    neutral: color.border.subtle,
  }
  return (
    <View
      accessibilityRole="list"
      accessibilityLabel={label}
      testID={testID}
      style={[{ flexDirection: 'row', gap: 6 }, style]}
    >
      {days.map((day) => {
        const open = selected === day.key
        const done = day.state === 'done'
        const edge = day.today || open ? tones.accent : done ? trained.solid : color.border.subtle
        return (
          <Pressable
            key={day.key}
            accessibilityRole={onSelect ? 'button' : 'text'}
            accessibilityLabel={describeDay(day)}
            accessibilityState={{ selected: open }}
            disabled={!onSelect}
            onPress={() => onSelect?.(day.key)}
            style={{
              flex: 1,
              alignItems: 'center',
              gap: 6,
              paddingVertical: base.space[2] + 2,
              borderRadius: base.radius.lg,
              backgroundColor: done
                ? trained.soft
                : day.today || open
                  ? color.bg.raised
                  : color.bg.surface,
              borderWidth: 1,
              borderColor: edge,
            }}
          >
            <Text
              style={{
                color: day.today || done ? color.text.primary : color.text.muted,
                fontFamily,
                fontSize: 11,
                fontWeight:
                  day.today || done ? base.font.weight.semibold : base.font.weight.regular,
              }}
            >
              {day.label}
            </Text>
            <View
              style={{
                width: 8,
                height: 8,
                borderRadius: 4,
                backgroundColor: tones[TONE[day.state]],
              }}
            />
          </Pressable>
        )
      })}
    </View>
  )
}
