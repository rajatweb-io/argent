import { useCallback, useEffect, useRef } from 'react'
import { HOLD } from './number'

/**
 * Press-and-hold that repeats an action: once at once, again after `HOLD.delay`,
 * then every `HOLD.interval` until released. Unmounting clears the timers.
 */
export function useHoldRepeat(action: (direction: 1 | -1) => void) {
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const latest = useRef(action)
  useEffect(() => {
    latest.current = action
  })

  const stop = useCallback(() => {
    if (timer.current) clearTimeout(timer.current)
    timer.current = null
  }, [])

  const start = useCallback(
    (direction: 1 | -1) => {
      stop()
      latest.current(direction)
      const tick = () => {
        latest.current(direction)
        timer.current = setTimeout(tick, HOLD.interval)
      }
      timer.current = setTimeout(tick, HOLD.delay)
    },
    [stop],
  )

  useEffect(() => stop, [stop])

  return { start, stop, holding: () => timer.current !== null }
}
