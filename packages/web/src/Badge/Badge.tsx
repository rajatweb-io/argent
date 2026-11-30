import type { BadgeContract } from '@rajatweb/argent-core'
import type { ComponentProps } from 'react'
import { cx } from '../cx'

export type BadgeProps = BadgeContract & ComponentProps<'span'>

export function Badge({ tone = 'neutral', variant = 'soft', className, ...rest }: BadgeProps) {
  return (
    <span
      {...rest}
      className={cx(
        'argent-badge',
        tone === 'neutral' && variant === 'solid' && 'argent-metal-control',
        className,
      )}
      data-tone={tone}
      data-variant={variant}
    />
  )
}
