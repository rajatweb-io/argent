import type { PopoverContract } from '@rajatweb/argent-core'
import { Popover as Radix } from 'radix-ui'
import type { ReactElement, ReactNode } from 'react'
import { cx } from '../cx'
import { useSurface } from '../metal/useSurface'

export type PopoverProps = PopoverContract & {
  /** Element that opens the popover. */
  trigger: ReactElement
  children: ReactNode
  /** @default 'bottom' */
  side?: 'top' | 'right' | 'bottom' | 'left'
  className?: string
}

export function Popover({
  label,
  trigger,
  children,
  side = 'bottom',
  className,
  ...state
}: PopoverProps) {
  const surface = useSurface('base')
  return (
    <Radix.Root {...state}>
      <Radix.Trigger asChild>{trigger}</Radix.Trigger>
      <Radix.Portal>
        <Radix.Content
          aria-label={label}
          side={side}
          sideOffset={8}
          collisionPadding={16}
          {...surface}
          className={cx('argent-surface argent-popup argent-popover', className)}
        >
          {children}
        </Radix.Content>
      </Radix.Portal>
    </Radix.Root>
  )
}
