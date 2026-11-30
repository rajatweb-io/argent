import { ArgentProvider, Plate, useTheme, type ThemePreference } from '@rajatweb/argent-native'
import type { Preview } from '@storybook/react-native'
import { useSyncExternalStore, type ReactNode } from 'react'
import { Pressable, ScrollView, Text, View } from 'react-native'

const THEMES: ThemePreference[] = ['system', 'dark', 'light']

// Kept outside React so the choice survives moving between stories.
let theme: ThemePreference = 'system'
const listeners = new Set<() => void>()
const subscribe = (listener: () => void) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function choose(next: ThemePreference) {
  theme = next
  listeners.forEach((listener) => listener())
}

function Canvas({ children }: { children: ReactNode }) {
  const { color } = useTheme()
  return (
    <View style={{ flex: 1, backgroundColor: color.bg.canvas }}>
      <View style={{ flexDirection: 'row', gap: 8, padding: 12 }}>
        {THEMES.map((option) => (
          <Pressable
            key={option}
            accessibilityRole="button"
            accessibilityState={{ selected: option === theme }}
            onPress={() => choose(option)}
            hitSlop={6}
            style={{
              paddingHorizontal: 12,
              paddingVertical: 8,
              borderRadius: 999,
              borderWidth: 1,
              borderColor: option === theme ? color.accent.solid : color.border.subtle,
            }}
          >
            <Text style={{ color: color.text.secondary, fontSize: 12 }}>{option}</Text>
          </Pressable>
        ))}
      </View>
      <ScrollView
        contentContainerStyle={{ padding: 24, gap: 24 }}
        keyboardShouldPersistTaps="handled"
      >
        {children}
      </ScrollView>
    </View>
  )
}

function Themed({ children }: { children: ReactNode }) {
  const current = useSyncExternalStore(subscribe, () => theme)
  return (
    <ArgentProvider theme={current}>
      <Canvas>{children}</Canvas>
    </ArgentProvider>
  )
}

const preview: Preview = {
  decorators: [
    (Story, { title }) => (
      <Themed>
        {title.startsWith('Core/') ? (
          <View style={{ padding: 14, borderRadius: 34, backgroundColor: '#08090b' }}>
            <Plate label="Surface" style={{ padding: 24 }}>
              <Story />
            </Plate>
          </View>
        ) : (
          <Story />
        )}
      </Themed>
    ),
  ],
}

export default preview
