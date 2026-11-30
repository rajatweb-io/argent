import { storybookTest } from '@storybook/addon-vitest/vitest-plugin'
import { playwright } from '@vitest/browser-playwright'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'

const configDir = fileURLToPath(new URL('.storybook', import.meta.url))

// Every story runs in a real browser with an axe check: on the page in both themes, then on
// each kind of plate.
const runs = [
  { name: 'dark', theme: 'dark', surface: 'page' },
  { name: 'light', theme: 'light', surface: 'page' },
  { name: 'plate', theme: 'dark', surface: 'plate' },
  { name: 'oxidised', theme: 'light', surface: 'oxidised plate' },
]

export default defineConfig({
  test: {
    projects: runs.map(({ name, theme, surface }) => ({
      plugins: [storybookTest({ configDir })],
      define: {
        'import.meta.env.STORYBOOK_THEME': JSON.stringify(theme),
        'import.meta.env.STORYBOOK_SURFACE': JSON.stringify(surface),
      },
      test: {
        name,
        browser: {
          enabled: true,
          headless: true,
          provider: playwright(),
          instances: [{ browser: 'chromium' as const }],
        },
      },
    })),
  },
})
