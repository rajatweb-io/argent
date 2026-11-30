import type { AccordionContract } from '@rajatweb/argent-core'
import { base } from '@rajatweb/tokens/native'
import type { ReactNode } from 'react'
import { Pressable, View, type StyleProp, type ViewStyle } from 'react-native'
import { Chevron } from '../Chevron'
import { Label } from '../Label'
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

const NONE: string[] = []

export function Accordion({
  items,
  multiple = false,
  value: valueProp,
  defaultValue = NONE,
  onValueChange,
  style,
}: AccordionProps) {
  const { color } = useTheme()
  const [value, setValue] = useControllable(valueProp, defaultValue, onValueChange)

  function toggle(item: string) {
    if (value.includes(item)) setValue(value.filter((open) => open !== item))
    else setValue(multiple ? [...value, item] : [item])
  }

  return (
    <View style={style}>
      {items.map((item) => {
        const expanded = value.includes(item.value)
        return (
          <View
            key={item.value}
            style={{
              borderBottomWidth: base.border.thin,
              borderBottomColor: color.border.subtle,
            }}
          >
            <Pressable
              accessibilityRole="button"
              accessibilityState={{ expanded, disabled: Boolean(item.disabled) }}
              disabled={item.disabled}
              onPress={() => toggle(item.value)}
              style={{
                minHeight: base.size.control.lg,
                paddingVertical: base.space[2],
                paddingHorizontal: base.space[1],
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
              <Chevron color={color.text.secondary} up={expanded} />
            </Pressable>
            {expanded && (
              <View style={{ paddingHorizontal: base.space[1], paddingBottom: base.space[4] }}>
                {typeof item.content === 'string' ? (
                  <Label style={{ color: color.text.secondary }}>{item.content}</Label>
                ) : (
                  item.content
                )}
              </View>
            )}
          </View>
        )
      })}
    </View>
  )
}
