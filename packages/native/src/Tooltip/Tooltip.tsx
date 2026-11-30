import type { TooltipContract } from '@rajatweb/argent-core'
import { base } from '@rajatweb/tokens/native'
import { useState } from 'react'
import { View } from 'react-native'
import { Anchored, useAnchor } from '../Anchored'
import { Label } from '../Label'
import { useTheme } from '../theme'
import { withHandler, type TriggerElement } from '../trigger'

export type TooltipProps = TooltipContract & {
  /** Pressable element the tooltip describes. */
  children: TriggerElement
  /** Preferred side. Flips when there is no room. @default 'top' */
  side?: 'top' | 'bottom'
  /** Name of the area that closes the tooltip. @default 'Close' */
  closeLabel?: string
}

/** Opens on a long press, as touch screens have no hover. Screen readers hear it as a hint. */
export function Tooltip({ content, children, side = 'top', closeLabel = 'Close' }: TooltipProps) {
  const { color } = useTheme()
  const { ref, anchor, measure } = useAnchor()
  const [open, setOpen] = useState(false)
  return (
    <>
      <View ref={ref} collapsable={false} onLayout={measure} style={{ alignSelf: 'flex-start' }}>
        {withHandler(
          children,
          'onLongPress',
          () => {
            measure()
            setOpen(true)
          },
          { accessibilityHint: content },
        )}
      </View>
      <Anchored
        open={open}
        onClose={() => setOpen(false)}
        closeLabel={closeLabel}
        anchor={anchor}
        prefer={side}
        style={{
          paddingHorizontal: base.space[3],
          paddingVertical: base.space[2],
          borderRadius: base.radius.sm,
          backgroundColor: color.text.primary,
        }}
      >
        <Label style={{ fontSize: base.font.size.sm, color: color.bg.canvas }}>{content}</Label>
      </Anchored>
    </>
  )
}
