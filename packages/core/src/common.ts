export type Size = 'sm' | 'md' | 'lg'

export type ThemeName = 'dark' | 'light'

export type ThemePreference = ThemeName | 'system'

export function resolveTheme(preference: ThemePreference, system: ThemeName): ThemeName {
  return preference === 'system' ? system : preference
}
