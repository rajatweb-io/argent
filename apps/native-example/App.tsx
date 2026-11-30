import { ArgentProvider, GlowButton, useTheme, type ThemePreference } from '@rajatweb/argent-native'
import { useState, type ReactNode } from 'react'
import { ScrollView, StatusBar, Text, View } from 'react-native'

function Section({ title, children }: { title: string; children: ReactNode }) {
  const { color } = useTheme()
  return (
    <View style={{ gap: 24 }}>
      <Text accessibilityRole="header" style={{ color: color.text.muted, fontSize: 14 }}>
        {title}
      </Text>
      {children}
    </View>
  )
}

function Gallery({ onTheme }: { onTheme: (theme: ThemePreference) => void }) {
  const { color, name } = useTheme()
  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: color.bg.canvas }}
      contentContainerStyle={{ paddingTop: 88, paddingHorizontal: 24, paddingBottom: 64, gap: 40 }}
    >
      <StatusBar barStyle={name === 'dark' ? 'light-content' : 'dark-content'} />
      <Text style={{ color: color.text.primary, fontSize: 28, fontWeight: '700' }}>Argent</Text>
      <Section title="GlowButton">
        <GlowButton onPress={() => onTheme(name === 'dark' ? 'light' : 'dark')}>
          Switch theme
        </GlowButton>
        <GlowButton variant="outline">Outline</GlowButton>
        <GlowButton pulse>Pulse</GlowButton>
        <GlowButton loading>Loading</GlowButton>
        <GlowButton disabled>Disabled</GlowButton>
        <GlowButton size="sm">Small</GlowButton>
        <GlowButton size="lg">Large</GlowButton>
        <GlowButton fullWidth>Full width</GlowButton>
      </Section>
    </ScrollView>
  )
}

export default function App() {
  const [theme, setTheme] = useState<ThemePreference>('system')
  return (
    <ArgentProvider theme={theme}>
      <Gallery onTheme={setTheme} />
    </ArgentProvider>
  )
}
