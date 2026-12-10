import { Button, GlowButton, useTheme } from '@rajatweb/argent-native'
import { base } from '@rajatweb/tokens/native'
import { useRef, useState } from 'react'
import {
  Animated,
  Pressable,
  Text,
  View,
  type GestureResponderEvent,
  type StyleProp,
  type ViewStyle,
} from 'react-native'
import {
  RPE_SCALE,
  SET_STEPS,
  describeRpe,
  differsFromLast,
  logLabel,
  setLoggerDefaults,
  useControllable,
  type SetLoggerContract,
  type SetValues,
} from '../../core'
import { NumberStepper } from '../NumberStepper/NumberStepper'

export type SetLoggerProps = SetLoggerContract & {
  style?: StyleProp<ViewStyle>
  testID?: string
}

/** How far a swipe must travel before it counts as logging the set, in px. */
const SWIPE = 112

/**
 * One card per set: steppers for weight and reps (or seconds), an RPE row that also
 * says it in words, "Same as last", and a Log button. Swiping the card right logs too.
 * The draft stays after logging, because the next set usually matches this one.
 */
export function SetLogger({
  setNumber,
  targetSets,
  target,
  loadUnit,
  timed = setLoggerDefaults.timed,
  values,
  defaultValues,
  onValuesChange,
  last,
  showRpe = setLoggerDefaults.showRpe,
  onLog,
  disabled = setLoggerDefaults.disabled,
  style,
  testID,
}: SetLoggerProps) {
  const { color, fontFamily } = useTheme()
  const [draft, setDraft] = useControllable<SetValues>(
    values,
    defaultValues ?? seed(last, loadUnit, timed),
    onValuesChange,
  )
  const [swiping, setSwiping] = useState(false)
  const [width, setWidth] = useState(0)
  const [slide] = useState(() => new Animated.Value(0))
  // Where the current touch began, for working out how far a swipe has travelled.
  const start = useRef({ x: 0, y: 0 })

  const update = (patch: Partial<SetValues>) => setDraft({ ...draft, ...patch })

  const log = () => onLog(draft)

  const settle = (toValue: number, then?: () => void) =>
    Animated.spring(slide, { toValue, useNativeDriver: true }).start(then)

  const travelled = (e: GestureResponderEvent) => ({
    dx: e.nativeEvent.pageX - start.current.x,
    dy: e.nativeEvent.pageY - start.current.y,
  })

  const muted = { color: color.text.muted, fontFamily, fontSize: base.font.size.sm }
  const wide = width >= 480 || !loadUnit
  const heading = `Set ${setNumber}${targetSets ? ` of ${targetSets}` : ''}`
  const rpeWords = draft.rpe != null ? describeRpe(draft.rpe) : 'How hard was it?'

  return (
    <View
      testID={testID}
      onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
      style={[{ borderRadius: base.radius.xl, overflow: 'hidden' }, style]}
    >
      {/* The track revealed as the card slides right. */}
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          right: 0,
          backgroundColor: color.status.successSoft,
          justifyContent: 'center',
          paddingLeft: base.space[6],
        }}
      >
        <Text
          style={{
            color: color.status.success,
            fontFamily,
            fontSize: base.font.size.lg,
            fontWeight: base.font.weight.semibold,
          }}
        >
          {swiping ? 'Release to log' : 'Logged'}
        </Text>
      </View>
      <Animated.View
        accessibilityLabel={heading}
        onTouchStart={(e) => {
          start.current = { x: e.nativeEvent.pageX, y: e.nativeEvent.pageY }
        }}
        // Taps go to the buttons. The card claims only a clear rightward drag,
        // so the list above keeps scrolling vertically.
        onStartShouldSetResponder={() => false}
        onMoveShouldSetResponder={(e) => {
          if (disabled) return false
          const { dx, dy } = travelled(e)
          return dx > 12 && dx > Math.abs(dy) * 1.5
        }}
        onResponderTerminationRequest={() => false}
        onResponderGrant={() => setSwiping(true)}
        onResponderMove={(e) => slide.setValue(Math.max(0, travelled(e).dx))}
        onResponderRelease={(e) => {
          setSwiping(false)
          if (travelled(e).dx >= SWIPE) {
            Animated.timing(slide, {
              toValue: width,
              duration: base.motion.duration.fast,
              useNativeDriver: true,
            }).start(() => {
              log()
              slide.setValue(0)
            })
          } else {
            settle(0)
          }
        }}
        onResponderTerminate={() => {
          setSwiping(false)
          settle(0)
        }}
        style={{
          transform: [{ translateX: slide }],
          padding: base.space[4],
          gap: base.space[4],
          borderRadius: base.radius.xl,
          borderWidth: base.border.thin,
          borderColor: color.glass.border,
          backgroundColor: color.bg.raised,
          opacity: disabled ? 0.6 : 1,
        }}
      >
        <View
          style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' }}
        >
          <Text
            accessibilityRole="header"
            style={{
              color: color.text.primary,
              fontFamily,
              fontSize: base.font.size.lg,
              fontWeight: base.font.weight.semibold,
            }}
          >
            {heading}
          </Text>
          {target ? <Text style={muted}>Target {target}</Text> : null}
        </View>

        {/* Two fields sit side by side only when the card is wide enough for big digits. */}
        <View style={{ flexDirection: wide ? 'row' : 'column', gap: base.space[3] }}>
          {loadUnit ? (
            <View style={{ flex: wide ? 1 : undefined, gap: base.space[1] }}>
              <Text style={muted}>Weight</Text>
              <NumberStepper
                label="Weight"
                size="lg"
                unit={loadUnit}
                step={SET_STEPS[loadUnit]}
                min={0}
                value={draft.weight ?? 0}
                onValueChange={(weight) => update({ weight })}
                disabled={disabled}
                testID={testID ? `${testID}-weight` : undefined}
              />
            </View>
          ) : null}
          <View style={{ flex: wide ? 1 : undefined, gap: base.space[1] }}>
            <Text style={muted}>{timed ? 'Time' : 'Reps'}</Text>
            {timed ? (
              <NumberStepper
                label="Seconds"
                size="lg"
                unit="s"
                step={SET_STEPS.seconds}
                min={0}
                value={draft.seconds ?? 0}
                onValueChange={(seconds) => update({ seconds })}
                disabled={disabled}
                testID={testID ? `${testID}-seconds` : undefined}
              />
            ) : (
              <NumberStepper
                label="Reps"
                size="lg"
                step={SET_STEPS.reps}
                min={0}
                value={draft.reps ?? 0}
                onValueChange={(reps) => update({ reps })}
                disabled={disabled}
                testID={testID ? `${testID}-reps` : undefined}
              />
            )}
          </View>
        </View>

        {showRpe ? (
          <View style={{ gap: base.space[2] }}>
            <View
              accessibilityRole="radiogroup"
              accessibilityLabel="Effort"
              style={{ flexDirection: 'row', gap: base.space[2] }}
            >
              {RPE_SCALE.map((rpe) => {
                const selected = draft.rpe === rpe
                return (
                  <Pressable
                    key={rpe}
                    accessibilityRole="radio"
                    accessibilityLabel={describeRpe(rpe)}
                    accessibilityState={{ checked: selected, disabled }}
                    disabled={disabled}
                    onPress={() => update({ rpe: selected ? null : rpe })}
                    style={{
                      flex: 1,
                      minHeight: base.size.touch.min,
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: base.radius.md,
                      borderWidth: base.border.thin,
                      borderColor: selected ? color.accent.solid : color.border.control,
                      backgroundColor: selected ? color.accent.solid : color.glass.fill,
                    }}
                  >
                    <Text
                      style={{
                        color: selected ? color.accent.on : color.text.primary,
                        fontFamily,
                        fontSize: base.font.size.md,
                        fontWeight: base.font.weight.semibold,
                      }}
                    >
                      {rpe}
                    </Text>
                  </Pressable>
                )
              })}
            </View>
            <Text style={muted} accessibilityLiveRegion="polite">
              {rpeWords}
            </Text>
          </View>
        ) : null}

        <View style={{ flexDirection: 'row', gap: base.space[3], alignItems: 'center' }}>
          {differsFromLast(draft, last) ? (
            <Button
              variant="ghost"
              disabled={disabled}
              onPress={() =>
                update({ weight: last?.weight, reps: last?.reps, seconds: last?.seconds })
              }
            >
              Same as last
            </Button>
          ) : null}
          <View style={{ flex: 1 }}>
            <GlowButton size="lg" fullWidth disabled={disabled} onPress={log}>
              {logLabel(setNumber, targetSets)}
            </GlowButton>
          </View>
        </View>
      </Animated.View>
    </View>
  )
}

/** First draft: the last set's numbers, or sensible zeros for the fields in use. */
function seed(last: SetValues | undefined, loadUnit?: string, timed?: boolean): SetValues {
  const draft: SetValues = { rpe: null }
  if (loadUnit) draft.weight = last?.weight ?? 0
  if (timed) draft.seconds = last?.seconds ?? 0
  else draft.reps = last?.reps ?? 0
  return draft
}
