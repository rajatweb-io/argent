import { cloneElement, type ReactElement } from 'react'
import type { GestureResponderEvent } from 'react-native'

export type TriggerElement = ReactElement<{
  onPress?: ((event: GestureResponderEvent) => void) | null
  onLongPress?: ((event: GestureResponderEvent) => void) | null
  accessibilityHint?: string
}>

/** Adds a handler to a trigger while keeping the one it already has. */
export function withHandler(
  trigger: TriggerElement,
  name: 'onPress' | 'onLongPress',
  handler: () => void,
  extra: { accessibilityHint?: string } = {},
) {
  return cloneElement(trigger, {
    ...extra,
    [name]: (event: GestureResponderEvent) => {
      trigger.props[name]?.(event)
      handler()
    },
  })
}
