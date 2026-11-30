import { resolveTheme, type ThemeName, type ThemePreference } from '@rajatweb/argent-core'
import { themes, type Theme } from '@rajatweb/tokens/native'
import { createContext, useContext, useMemo, type ReactNode } from 'react'
import { useColorScheme } from 'react-native'

export type ArgentTheme = Theme & {
  name: ThemeName
  /** Set once the app has loaded the font. Until then the system font is used. */
  fontFamily?: string
}

const ThemeContext = createContext<ArgentTheme>({ ...themes.dark, name: 'dark' })

export type ArgentProviderProps = {
  /** @default 'system' */
  theme?: ThemePreference
  /** Family name of a font the app has already loaded, for example `DM Sans`. */
  fontFamily?: string
  children: ReactNode
}

export function ArgentProvider({ theme = 'system', fontFamily, children }: ArgentProviderProps) {
  const system: ThemeName = useColorScheme() === 'light' ? 'light' : 'dark'
  const name = resolveTheme(theme, system)
  const value = useMemo(() => ({ ...themes[name], name, fontFamily }), [name, fontFamily])
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

/** The theme in use. Outside an ArgentProvider this is the dark theme. */
export function useTheme(): ArgentTheme {
  return useContext(ThemeContext)
}
