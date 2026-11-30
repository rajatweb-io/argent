import type { SalverContract } from '@rajatweb/argent-core'
import type { ComponentProps, CSSProperties } from 'react'
import { cx } from '../cx'
import { useMetal } from '../metal/ArgentProvider'
import { useSalver } from './useSalver'

export type SalverProps = SalverContract & Omit<ComponentProps<'div'>, 'aria-label' | 'ref'>

/** A tray of plates cut from one sheet of metal. */
export function Salver({
  label,
  rowHeight = 200,
  className,
  style,
  children,
  ...rest
}: SalverProps) {
  const settings = useMetal()
  const { ref, ringRef } = useSalver(settings)
  return (
    <div
      {...rest}
      ref={ref}
      role="group"
      aria-label={label}
      className={cx('argent-salver', className)}
      style={
        {
          '--argent-row': `${rowHeight}px`,
          '--argent-corner': `${settings.cornerSize}px`,
          ...style,
        } as CSSProperties
      }
    >
      {children}
      <svg ref={ringRef} className="argent-ring" aria-hidden="true">
        <path />
        <path />
        <path />
      </svg>
    </div>
  )
}
