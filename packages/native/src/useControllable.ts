import { useState } from 'react'

/** Uses `value` when the app controls it, and its own state otherwise. */
export function useControllable<T>(
  value: T | undefined,
  defaultValue: T,
  onChange?: (value: T) => void,
): [T, (next: T) => void] {
  const [inner, setInner] = useState(defaultValue)
  const current = value === undefined ? inner : value
  return [
    current,
    (next) => {
      if (Object.is(next, current)) return
      if (value === undefined) setInner(next)
      onChange?.(next)
    },
  ]
}
