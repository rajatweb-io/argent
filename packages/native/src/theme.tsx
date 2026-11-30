import { resolveTheme, type ThemeName, type ThemePreference } from '@rajatweb/argent-core'
import { themes, type Theme } from '@rajatweb/tokens/native'
import { createContext, useContext, useMemo, type ReactNode } from 'react'
import { useColorScheme } from 'react-native'

export type ArgentTheme = Theme & {
  name: ThemeName
  /** Set once the app has loaded the font. Until then the system font is used. */
  fontFamily?: string
}

export const ThemeContext = createContext<ArgentTheme>({ ...themes.dark, name: 'dark' })

type Choice = { theme: ThemePreference; fontFamily?: string }

const ChoiceContext = createContext<Choice>({ theme: 'system' })

type ThemeProviderProps = {
  /** Follows the provider above, or the device when there is none. */
  theme?: ThemePreference
  /** Family name of a font the app has already loaded, for example `DM Sans`. */
  fontFamily?: string
  children: ReactNode
}

export function ThemeProvider({ theme, fontFamily, children }: ThemeProviderProps) {
  const outer = useContext(ChoiceContext)
  const preference = theme ?? outer.theme
  const font = fontFamily ?? outer.fontFamily
  const system: ThemeName = useColorScheme() === 'light' ? 'light' : 'dark'
  const name = resolveTheme(preference, system)
  const choice = useMemo(() => ({ theme: preference, fontFamily: font }), [preference, font])
  const value = useMemo(() => ({ ...themes[name], name, fontFamily: font }), [name, font])
  return (
    <ChoiceContext.Provider value={choice}>
      <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
    </ChoiceContext.Provider>
  )
}

/** The theme in use. Outside an ArgentProvider this is the dark theme. */
export function useTheme(): ArgentTheme {
  return useContext(ThemeContext)
}
