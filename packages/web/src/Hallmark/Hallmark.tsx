import { FINENESS } from '@rajatweb/argent-core'
import type { ComponentProps } from 'react'
import { cx } from '../cx'
import { useMetal } from '../metal/ArgentProvider'

export type HallmarkProps = Omit<ComponentProps<'span'>, 'children' | 'role' | 'aria-label'>

/**
 * Maker's initials, the alchemists' sign for the metal and its fineness, all from
 * the ArgentProvider. Decorative: it is not an assay mark.
 */
export function Hallmark({ className, ...rest }: HallmarkProps) {
  const { maker, metal } = useMetal()
  const gold = metal === 'gold'
  return (
    <span
      {...rest}
      role="img"
      aria-label={`${maker}, ${gold ? 'gold' : 'silver'}, ${FINENESS[metal]}`}
      className={cx('argent-hallmark', className)}
    >
      <span>{maker}</span>
      <span>
        <svg viewBox="0 0 16 16" aria-hidden="true">
          {gold ? (
            <>
              <circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <circle cx="8" cy="8" r="1.8" />
            </>
          ) : (
            <path d="M11 1.2a7 7 0 1 0 0 13.6A5.6 5.6 0 0 1 11 1.2z" />
          )}
        </svg>
      </span>
      <span>{FINENESS[metal]}</span>
    </span>
  )
}
