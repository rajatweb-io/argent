export type ArgentPlatform = 'web' | 'native'

/**
 * Every component and the platforms that ship it. Each package has a test that
 * fails when its exports do not match, so the platforms cannot drift silently.
 */
export const components = {
  Accordion: ['web', 'native'],
  Badge: ['web', 'native'],
  Button: ['web', 'native'],
  Checkbox: ['web', 'native'],
  Dialog: ['web', 'native'],
  IconButton: ['web', 'native'],
  Input: ['web', 'native'],
  Popover: ['web', 'native'],
  RadioGroup: ['web', 'native'],
  Select: ['web', 'native'],
  Switch: ['web', 'native'],
  Tabs: ['web', 'native'],
  Textarea: ['web', 'native'],
  ToastProvider: ['web', 'native'],
  Tooltip: ['web', 'native'],
  GlowButton: ['web', 'native'],
  ArgentProvider: ['web', 'native'],
  Hallmark: ['web', 'native'],
  Plate: ['web', 'native'],
  Salver: ['web', 'native'],
  TimerRing: ['web', 'native'],
  ThemeToggle: ['web'],
} as const satisfies Record<string, readonly ArgentPlatform[]>

export function componentsFor(platform: ArgentPlatform): string[] {
  return Object.entries(components)
    .filter(([, platforms]) => (platforms as readonly string[]).includes(platform))
    .map(([name]) => name)
    .sort()
}
