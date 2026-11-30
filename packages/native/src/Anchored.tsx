import { base } from '@rajatweb/tokens/native'
import { useRef, useState, type ComponentRef, type ReactNode } from 'react'
import { Modal, Pressable, useWindowDimensions, View } from 'react-native'
import type { PlateTone } from '@rajatweb/argent-core'
import type { StyleProp, ViewStyle } from 'react-native'
import { Surface } from './metal/MetalSurface'
import { place, type Anchor, type Box } from './place'

/** Measures a trigger so a popup can be placed next to it. */
export function useAnchor() {
  const ref = useRef<ComponentRef<typeof View>>(null)
  const [anchor, setAnchor] = useState<Anchor>({ x: 0, y: 0, width: 0, height: 0 })
  const measure = () =>
    ref.current?.measureInWindow((x: number, y: number, width: number, height: number) =>
      setAnchor({ x, y, width, height }),
    )
  return { ref, anchor, measure }
}

type AnchoredProps = {
  open: boolean
  onClose: () => void
  closeLabel: string
  anchor: Anchor
  prefer: 'top' | 'bottom'
  label?: string
  tone: PlateTone
  children: ReactNode
  style: StyleProp<ViewStyle>
}

export function Anchored({
  open,
  onClose,
  closeLabel,
  anchor,
  prefer,
  label,
  tone,
  children,
  style,
}: AnchoredProps) {
  const window = useWindowDimensions()
  const [box, setBox] = useState<Box | null>(null)
  const position = box ? place(anchor, box, window, prefer) : { top: 0, left: 0 }
  return (
    <Modal visible={open} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={closeLabel}
        onPress={onClose}
        style={{ position: 'absolute', inset: 0 }}
      />
      <Surface
        tone={tone}
        accessibilityLabel={label}
        onAccessibilityEscape={onClose}
        onLayout={({ nativeEvent: { layout } }) =>
          setBox({ width: layout.width, height: layout.height })
        }
        style={[
          {
            position: 'absolute',
            maxWidth: Math.min(320, window.width - base.space[8]),
            opacity: box ? 1 : 0,
          },
          position,
          style,
        ]}
      >
        {children}
      </Surface>
    </Modal>
  )
}
