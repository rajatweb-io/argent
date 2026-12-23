import { Button, Plate, TimerRing, useTheme } from '@rajatweb/argent-native'
import { useEffect, useRef, useState } from 'react'
import { Text, View, type StyleProp, type ViewStyle } from 'react-native'
import {
  describeRest,
  formatClock,
  restProgress,
  restRemaining,
  restTimerDefaults,
  type RestTimerContract,
} from '../../core'

export type RestTimerProps = RestTimerContract & {
  style?: StyleProp<ViewStyle>
}

/**
 * The pause between sets. A Plate with the clock in the middle, a line running round the
 * edge that empties as the rest runs out, what comes next, and two buttons: add time or skip.
 * The clock is derived from a timestamp, so a phone that sleeps for a while still shows the
 * right number when it wakes.
 */
export function RestTimer({
  label = restTimerDefaults.label,
  seconds,
  startedAt,
  extendBy = restTimerDefaults.extendBy,
  next,
  onDone,
  onSkip,
  style,
}: RestTimerProps) {
  const { color, fontFamily } = useTheme()
  // Fixed once on mount: the moment the rest began.
  const [began] = useState(() => startedAt ?? Date.now())
  const [extra, setExtra] = useState(0)
  const [now, setNow] = useState(() => Date.now())
  const total = seconds + extra
  const endsAt = began + total * 1000
  const remaining = restRemaining(endsAt, now)
  const firedDone = useRef(false)

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 250)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    if (remaining === 0 && !firedDone.current) {
      firedDone.current = true
      onDone?.()
    }
  }, [remaining, onDone])

  const over = remaining === 0

  return (
    <View
      accessibilityRole="timer"
      accessibilityLabel={describeRest(remaining, total, next, label)}
      style={style}
    >
      <Plate
        label={label}
        tone={over ? 'accent' : 'base'}
        style={{ alignItems: 'center', gap: 12, paddingVertical: 20 }}
      >
        <TimerRing
          label={`${label} remaining`}
          value={restProgress(remaining, total)}
          valueText={`${remaining} seconds left`}
          running={!over}
        />
        <Text
          style={{
            color: over ? color.accent.on : color.text.muted,
            fontFamily,
            fontSize: 12,
            fontWeight: '500',
            letterSpacing: 0.8,
            textTransform: 'uppercase',
          }}
        >
          {over ? 'Go' : label}
        </Text>
        <Text
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          style={{
            color: over ? color.accent.on : color.text.primary,
            fontFamily,
            fontSize: 48,
            fontWeight: '700',
            lineHeight: 54,
            fontVariant: ['tabular-nums'],
          }}
        >
          {formatClock(remaining)}
        </Text>
        {next ? (
          <Text
            style={{
              color: over ? color.accent.on : color.text.secondary,
              fontFamily,
              fontSize: 13,
              textAlign: 'center',
            }}
          >
            {next}
          </Text>
        ) : null}
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Button size="sm" variant="outline" onPress={() => setExtra((e) => e + extendBy)}>
            {`+${extendBy} s`}
          </Button>
          <Button size="sm" variant={over ? 'solid' : 'ghost'} onPress={onSkip}>
            {over ? 'Next set' : 'Skip'}
          </Button>
        </View>
      </Plate>
    </View>
  )
}
