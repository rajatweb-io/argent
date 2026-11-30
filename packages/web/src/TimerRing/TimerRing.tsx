import { clampProgress, outlinePath, type TimerRingContract } from '@rajatweb/argent-core'
import { useLayoutEffect, useRef, type ComponentProps } from 'react'
import { cx } from '../cx'
import { useMetal } from '../metal/ArgentProvider'

export type TimerRingProps = TimerRingContract &
  Omit<ComponentProps<'svg'>, 'children' | 'role' | 'ref'>

const INSET = 8

/** A line that runs round the inside of a Plate and empties as `value` falls. */
export function TimerRing({
  label,
  value,
  valueText,
  running = true,
  className,
  ...rest
}: TimerRingProps) {
  const { corners, cornerSize } = useMetal()
  const ref = useRef<SVGSVGElement>(null)
  const left = clampProgress(value)

  useLayoutEffect(() => {
    const svg = ref.current
    const line = svg?.querySelector('path')
    if (!svg || !line) return
    const trace = () => {
      const { clientWidth: width, clientHeight: height } = svg
      line.setAttribute(
        'd',
        outlinePath(
          INSET,
          INSET,
          Math.max(0, width - 2 * INSET),
          Math.max(0, height - 2 * INSET),
          Math.max(2, cornerSize - (corners === 'scoop' ? 0 : INSET)),
          corners,
        ),
      )
    }
    trace()
    if (typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(trace)
    observer.observe(svg)
    return () => observer.disconnect()
  }, [corners, cornerSize])

  return (
    <svg
      {...rest}
      ref={ref}
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(left * 100)}
      aria-valuetext={valueText}
      className={cx('argent-timer-ring', className)}
      data-running={running || undefined}
    >
      <path pathLength={100} strokeDasharray={`${left * 100} 200`} />
    </svg>
  )
}
