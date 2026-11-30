import type { TabsContract } from '@rajatweb/argent-core'
import { base } from '@rajatweb/tokens/native'
import type { ReactNode } from 'react'
import { Pressable, ScrollView, View, type StyleProp, type ViewStyle } from 'react-native'
import { Label } from '../Label'
import { useControlMetal } from '../metal/context'
import { controlSurface, metalShades, wellSurface } from '../metal/surface'
import { useTheme } from '../theme'
import { useControllable } from '../useControllable'

export type TabItem = { value: string; label: string; content: ReactNode; disabled?: boolean }

export type TabsProps = TabsContract & {
  items: readonly TabItem[]
  style?: StyleProp<ViewStyle>
}

export function Tabs({
  label,
  items,
  value: valueProp,
  defaultValue,
  onValueChange,
  style,
}: TabsProps) {
  const { color } = useTheme()
  const metal = useControlMetal()
  const first = items.find((item) => !item.disabled)?.value ?? ''
  const [value, setValue] = useControllable(valueProp, defaultValue ?? first, onValueChange)
  const active = items.find((item) => item.value === value)

  return (
    <View style={style}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        accessibilityRole="tablist"
        accessibilityLabel={label}
        contentContainerStyle={{ flexGrow: 1, gap: 2, padding: 4 }}
        style={[
          {
            borderRadius: 14,
            borderWidth: base.border.thin,
            borderColor: color.border.subtle,
          },
          wellSurface,
          { backgroundColor: color.bg.surface },
        ]}
      >
        {items.map((item) => {
          const selected = item.value === value
          return (
            <Pressable
              key={item.value}
              accessibilityRole="tab"
              accessibilityState={{ selected, disabled: Boolean(item.disabled) }}
              disabled={item.disabled}
              onPress={() => setValue(item.value)}
              style={[
                {
                  flexGrow: 1,
                  minHeight: base.size.touch.min,
                  alignItems: 'center',
                  justifyContent: 'center',
                  paddingHorizontal: base.space[4],
                  borderRadius: 10,
                  opacity: item.disabled ? 0.5 : 1,
                },
                selected && controlSurface(metal),
              ]}
            >
              <Label
                style={{
                  color: selected ? metalShades(metal).on : color.text.secondary,
                  fontWeight: base.font.weight.semibold,
                }}
              >
                {item.label}
              </Label>
            </Pressable>
          )
        })}
      </ScrollView>
      <View style={{ paddingVertical: base.space[4] }}>
        {typeof active?.content === 'string' ? <Label>{active.content}</Label> : active?.content}
      </View>
    </View>
  )
}
