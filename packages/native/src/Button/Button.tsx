import type { ButtonContract } from '@rajatweb/argent-core'
import { useState, type ReactNode } from 'react'
import { ActivityIndicator, Pressable } from 'react-native'
import type { PressableProps, StyleProp, ViewStyle } from 'react-native'
import { Label } from '../Label'
import { useControlMetal } from '../metal/context'
import { useTheme } from '../theme'
import { buttonStyles } from './styles'

export type ButtonProps = ButtonContract &
  Omit<PressableProps, 'children' | 'disabled' | 'style'> & {
    children?: ReactNode
    style?: StyleProp<ViewStyle>
  }

type BaseProps = ButtonProps & { iconOnly?: boolean }

export function ButtonBase({
  variant = 'solid',
  size = 'md',
  loading = false,
  disabled = false,
  fullWidth = false,
  iconOnly = false,
  children,
  style,
  accessibilityState,
  onPressIn,
  onPressOut,
  ...rest
}: BaseProps) {
  const theme = useTheme()
  const metal = useControlMetal()
  const [pressed, setPressed] = useState(false)
  const inactive = disabled || loading
  const styles = buttonStyles({
    theme,
    variant,
    size,
    pressed: pressed && !inactive,
    disabled,
    fullWidth,
    iconOnly,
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
      {loading && <ActivityIndicator size="small" color={styles.label.color} />}
      {isText ? <Label style={styles.label}>{children}</Label> : !(iconOnly && loading) && children}
    </Pressable>
  )
}

export function Button(props: ButtonProps) {
  return <ButtonBase {...props} />
}
