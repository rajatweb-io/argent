import '@rajatweb/argent/styles.css'
import { setTheme, type ThemePreference } from '@rajatweb/argent'
import type { Preview } from '@storybook/react-vite'
import './preview.css'

const preview: Preview = {
  tags: ['autodocs'],
  parameters: { layout: 'centered', a11y: { test: 'error' } },
  globalTypes: {
    theme: {
      description: 'Argent theme',
      toolbar: {
        title: 'Theme',
        icon: 'contrast',
        items: ['dark', 'light', 'system'],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { theme: import.meta.env.STORYBOOK_THEME ?? 'dark' },
  // A loader runs before the story renders, so nothing is measured mid-transition.
  loaders: [
    ({ globals }) => {
      setTheme(globals.theme as ThemePreference, { persist: false })
      return {}
    },
  ],
}

export default preview
