import { resolveMetal, type MetalContract, type ThemePreference } from '@rajatweb/argent-core'
import { useMemo, type ReactNode } from 'react'
import { MetalContext } from './metal/context'
import { ThemeProvider } from './theme'

export type ArgentProviderProps = MetalContract & {
  /** Follows the provider above, or the device when there is none. */
  theme?: ThemePreference
  /** Family name of a font the app has already loaded, for example `DM Sans`. */
  fontFamily?: string
  children: ReactNode
}

/** Chooses the theme, metal and structure for everything inside it. */
export function ArgentProvider({ theme, fontFamily, children, ...metal }: ArgentProviderProps) {
  const key = JSON.stringify(metal)
  const settings = useMemo(() => resolveMetal(JSON.parse(key) as MetalContract), [key])
  return (
    <ThemeProvider theme={theme} fontFamily={fontFamily}>
      <MetalContext.Provider value={settings}>{children}</MetalContext.Provider>
    </ThemeProvider>
  )
}
