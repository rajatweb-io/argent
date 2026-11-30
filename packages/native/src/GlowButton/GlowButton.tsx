import { glowButtonDefaults, type GlowButtonContract } from '@rajatweb/argent-core'
import { useEffect, useState, type ReactNode } from 'react'
import { ActivityIndicator, Animated, Easing, Pressable, Text, View } from 'react-native'
import type { PressableProps, StyleProp, ViewStyle } from 'react-native'
import { useControlMetal } from '../metal/context'
import { useTheme } from '../theme'
import { useReducedMotion } from '../useReducedMotion'
import { glowButtonStyles } from './styles'

export type GlowButtonProps = GlowButtonContract &
  Omit<PressableProps, 'children' | 'disabled' | 'style'> & {
    children: ReactNode
    style?: StyleProp<ViewStyle>
  }

const REST = 0.6

export function GlowButton({
  variant = glowButtonDefaults.variant,
  size = glowButtonDefaults.size,
  pulse = glowButtonDefaults.pulse,
  loading = glowButtonDefaults.loading,
  disabled = glowButtonDefaults.disabled,
  fullWidth = glowButtonDefaults.fullWidth,
  children,
  style,
  accessibilityState,
  onPressIn,
  onPressOut,
  ...rest
}: GlowButtonProps) {
  const theme = useTheme()
  const metal = useControlMetal()
  const reducedMotion = useReducedMotion()
  const [pressed, setPressed] = useState(false)
  const [glow] = useState(() => new Animated.Value(REST))
  const inactive = disabled || loading
  const animate = pulse && !inactive && !reducedMotion

  useEffect(() => {
    if (!animate) {
      glow.setValue(REST)
      return
    }
    const to = (toValue: number) =>
      Animated.timing(glow, {
        toValue,
        duration: 1200,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      })
    const loop = Animated.loop(Animated.sequence([to(1), to(0.35)]))
    loop.start()
    return () => loop.stop()
  }, [animate, glow])

  const styles = glowButtonStyles({
    theme,
    variant,
    size,
    pressed: pressed && !inactive,
    disabled,
    fullWidth,
    metal,
  })
  const isText = typeof children === 'string' || typeof children === 'number'

  return (
    <Pressable
      hitSlop={styles.hitSlop}
      accessibilityRole="button"
      {...rest}
      accessibilityState={{ ...accessibilityState, disabled: inactive, busy: loading }}
      disabled={inactive}
      onPressIn={(event) => {
        setPressed(true)
        onPressIn?.(event)
      }}
      onPressOut={(event) => {
        setPressed(false)
        onPressOut?.(event)
      }}
      style={[styles.root, style]}
    >
      {!inactive && <Animated.View pointerEvents="none" style={[styles.glow, { opacity: glow }]} />}
      <View style={styles.surface}>
        {loading && <ActivityIndicator size="small" color={styles.label.color} />}
        {isText ? (
          <Text style={[styles.label, { fontFamily: theme.fontFamily }]}>{children}</Text>
        ) : (
          children
        )}
      </View>
    </Pressable>
  )
}
