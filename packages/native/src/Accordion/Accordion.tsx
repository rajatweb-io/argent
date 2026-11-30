import type { AccordionContract } from '@rajatweb/argent-core'
import { base } from '@rajatweb/tokens/native'
import type { ReactNode } from 'react'
import { Pressable, View, type StyleProp, type ViewStyle } from 'react-native'
import { Chevron } from '../Chevron'
import { Label } from '../Label'
import { Surface } from '../metal/MetalSurface'
import { useTheme } from '../theme'
import { useControllable } from '../useControllable'

export type AccordionItem = {
  value: string
  title: string
  content: ReactNode
  disabled?: boolean
}

export type AccordionProps = AccordionContract & {
  items: readonly AccordionItem[]
  style?: StyleProp<ViewStyle>
}

function ThemedChevron({ up }: { up: boolean }) {
  return <Chevron color={useTheme().color.text.primary} up={up} />
}

const NONE: string[] = []

export function Accordion({
  items,
  multiple = false,
  value: valueProp,
  defaultValue = NONE,
  onValueChange,
  style,
}: AccordionProps) {
  const [value, setValue] = useControllable(valueProp, defaultValue, onValueChange)

  function toggle(item: string) {
    if (value.includes(item)) setValue(value.filter((open) => open !== item))
    else setValue(multiple ? [...value, item] : [item])
  }

  return (
    <View
      style={[{ gap: 6, padding: 6, borderRadius: 18, backgroundColor: base.color.tray }, style]}
    >
      {items.map((item) => {
        const expanded = value.includes(item.value)
        return (
          <Surface key={item.value} tone="base" style={{ overflow: 'hidden', borderRadius: 12 }}>
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ expanded, disabled: Boolean(item.disabled) }}
              disabled={item.disabled}
              onPress={() => toggle(item.value)}
              style={{
                minHeight: base.size.control.lg,
                paddingVertical: base.space[2],
                paddingHorizontal: base.space[4],
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: base.space[4],
                opacity: item.disabled ? 0.5 : 1,
              }}
            >
              <Label style={{ flexShrink: 1, fontWeight: base.font.weight.medium }}>
                {item.title}
              </Label>
              <ThemedChevron up={expanded} />
            </Pressable>
            {expanded && (
              <View style={{ paddingHorizontal: base.space[4], paddingBottom: base.space[4] }}>
                {typeof item.content === 'string' ? <Label>{item.content}</Label> : item.content}
              </View>
            )}
          </Surface>
        )
      })}
    </View>
  )
}
