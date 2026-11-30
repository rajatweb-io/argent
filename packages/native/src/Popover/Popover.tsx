import type { PopoverContract } from '@rajatweb/argent-core'
import { base } from '@rajatweb/tokens/native'
import { useEffect, type ReactNode } from 'react'
import { View } from 'react-native'
import { Anchored, useAnchor } from '../Anchored'
import { Label } from '../Label'
import { withHandler, type TriggerElement } from '../trigger'
import { useControllable } from '../useControllable'

export type PopoverProps = PopoverContract & {
  /** Element that opens the popover. */
  trigger: TriggerElement
  children: ReactNode
  /** Preferred side. Flips when there is no room. @default 'bottom' */
  side?: 'top' | 'bottom'
  /** Name of the area that closes the popover. @default 'Close' */
  closeLabel?: string
}

export function Popover({
  label,
  trigger,
  children,
  side = 'bottom',
  closeLabel = 'Close',
  open: openProp,
  defaultOpen = false,
  onOpenChange,
}: PopoverProps) {
  const { ref, anchor, measure } = useAnchor()
  const [open, setOpen] = useControllable(openProp, defaultOpen, onOpenChange)

  // Covers popovers the app opens itself.
  useEffect(() => {
    if (open) measure()
    // eslint-disable-next-line react-hooks/exhaustive-deps -- measure only when opening
  }, [open])

  return (
    <>
      <View ref={ref} collapsable={false} onLayout={measure} style={{ alignSelf: 'flex-start' }}>
        {withHandler(trigger, 'onPress', () => setOpen(true))}
      </View>
      <Anchored
        open={open}
        onClose={() => setOpen(false)}
        closeLabel={closeLabel}
        anchor={anchor}
        prefer={side}
        label={label}
        tone="base"
        style={{
          padding: base.space[4],
          borderRadius: base.radius.lg,
        }}
      >
        {typeof children === 'string' ? <Label>{children}</Label> : children}
      </Anchored>
    </>
  )
}
