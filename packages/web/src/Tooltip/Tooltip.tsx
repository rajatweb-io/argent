import type { TooltipContract } from '@rajatweb/argent-core'
import { Tooltip as Radix } from 'radix-ui'
import type { ReactElement } from 'react'
import { useSurface } from '../metal/useSurface'

export type TooltipProps = TooltipContract & {
  /** Focusable element the tooltip describes. */
  children: ReactElement
  /** @default 'top' */
  side?: 'top' | 'right' | 'bottom' | 'left'
}

export function Tooltip({ content, children, side = 'top' }: TooltipProps) {
  const surface = useSurface('contrast')
  return (
    <Radix.Provider delayDuration={300}>
      <Radix.Root>
        <Radix.Trigger asChild>{children}</Radix.Trigger>
        <Radix.Portal>
          <Radix.Content
            side={side}
            sideOffset={6}
            collisionPadding={8}
            {...surface}
            className="argent-surface argent-tooltip"
          >
            {content}
          </Radix.Content>
        </Radix.Portal>
      </Radix.Root>
    </Radix.Provider>
  )
}
