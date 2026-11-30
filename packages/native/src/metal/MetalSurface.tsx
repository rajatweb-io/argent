import {
  plateMetal,
  plateTheme,
  type Metal,
  type MetalSettings,
  type PlateTone,
} from '@rajatweb/argent-core'
import { themes } from '@rajatweb/tokens/native'
import { useMemo, type ReactNode } from 'react'
import { View, type ViewProps } from 'react-native'
import { ThemeContext, useTheme, type ArgentTheme } from '../theme'
import { PlateMetalContext, useMetal } from './context'
import { metalShades, plateSurface } from './surface'

// Theme status colours are tuned for page backgrounds, so darken or lighten them for metal.
const STATUS = {
  light: {
    success: '#0b4426',
    warning: '#4a3000',
    danger: '#6a0c0c',
    info: '#0a3a63',
    on: '#ffffff',
  },
  dark: {
    success: '#b6f5d3',
    warning: '#ffe9a8',
    danger: '#ffd6d6',
    info: '#cdeaff',
    on: '#0c0d12',
  },
}

/** Style for a piece of metal of this tone. */
export function surfaceStyle(metal: Metal, settings: MetalSettings, x = 0, y = 0) {
  return {
    borderWidth: 1,
    borderColor: `${metalShades(metal).edge}99`,
    ...plateSurface({
      metal,
      finish: settings.finish,
      texture: settings.texture,
      patina: settings.patina,
      x,
      y,
    }),
  }
}

/** Gives everything inside colours that suit the metal. */
export function SurfaceProvider({ metal, children }: { metal: Metal; children?: ReactNode }) {
  const { fontFamily } = useTheme()
  const { on } = metalShades(metal)
  const theme = useMemo((): ArgentTheme => {
    const name = plateTheme(metal)
    const { color, shadow } = themes[name]
    return {
      name,
      fontFamily,
      shadow,
      color: {
        ...color,
        bg: {
          ...color.bg,
          surface: name === 'dark' ? 'rgba(255, 255, 255, 0.06)' : 'rgba(255, 255, 255, 0.34)',
        },
        text: { ...color.text, primary: on, secondary: on, muted: on },
        accent: { ...color.accent, text: on, soft: `${on}24` },
        border: { ...color.border, control: `${on}b8`, subtle: `${on}4d` },
        status: { ...color.status, ...STATUS[name] },
      },
    }
  }, [metal, on, fontFamily])
  return (
    <PlateMetalContext.Provider value={metal}>
      <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
    </PlateMetalContext.Provider>
  )
}

/** A piece of metal, for popups and strips. */
export function Surface({
  tone,
  style,
  children,
  ...rest
}: ViewProps & { tone: PlateTone; children?: ReactNode }) {
  const settings = useMetal()
  const metal = plateMetal(tone, settings)
  return (
    <View {...rest} style={[surfaceStyle(metal, settings), style]}>
      <SurfaceProvider metal={metal}>{children}</SurfaceProvider>
    </View>
  )
}
