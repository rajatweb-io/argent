import {
  ArgentProvider,
  useTheme,
  type BaseMetal,
  type Corners,
  type Finish,
  type ThemePreference,
} from '@rajatweb/argent-native'
import type { Preview } from '@storybook/react-native-web-vite'
import type { ReactNode } from 'react'
import { View } from 'react-native'

/** A phone-width column on the theme's own background. */
function Screen({ children }: { children: ReactNode }) {
  const { color } = useTheme()
  return (
    <View style={{ minHeight: '100vh' as never, backgroundColor: color.bg.canvas }}>
      <View style={{ width: 390, maxWidth: '100%', alignSelf: 'center', padding: 24 }}>
        {children}
      </View>
    </View>
  )
}

const item = (title: string, items: string[]) => ({
  description: title,
  toolbar: { title, items, dynamicTitle: true },
})

const preview: Preview = {
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen', backgrounds: { disable: true } },
  globalTypes: {
    metal: item('Metal', ['fine', 'britannia', 'sterling', 'coin', 'gold']),
    finish: item('Finish', ['satin', 'brushed', 'mirror']),
    corners: item('Corners', ['round', 'square', 'chamfer', 'scoop']),
    theme: item('Theme', ['dark', 'light', 'system']),
  },
  initialGlobals: { metal: 'sterling', finish: 'brushed', corners: 'round', theme: 'dark' },
  decorators: [
    (Story, { globals }) => (
      <ArgentProvider
        theme={globals.theme as ThemePreference}
        metal={globals.metal as BaseMetal}
        finish={globals.finish as Finish}
        corners={globals.corners as Corners}
      >
        <Screen>
          <Story />
        </Screen>
      </ArgentProvider>
    ),
  ],
}

export default preview
