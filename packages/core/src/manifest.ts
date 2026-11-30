export type ArgentPlatform = 'web' | 'native'

/**
 * Every component and the platforms that ship it. Each package has a test that
 * fails when its exports do not match, so the platforms cannot drift silently.
 */
export const components = {
  GlowButton: ['web', 'native'],
  ThemeToggle: ['web'],
} as const satisfies Record<string, readonly ArgentPlatform[]>

export function componentsFor(platform: ArgentPlatform): string[] {
  return Object.entries(components)
    .filter(([, platforms]) => (platforms as readonly string[]).includes(platform))
    .map(([name]) => name)
    .sort()
}
