import '@rajatweb/argent/styles.css'
import { setTheme } from '@rajatweb/argent'
import type { Preview } from '@storybook/react-vite'
import { useEffect } from 'react'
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
  initialGlobals: { theme: 'dark' },
  decorators: [
    (Story, { globals }) => {
      const theme = globals.theme as 'dark' | 'light' | 'system'
      useEffect(() => setTheme(theme, { persist: false }), [theme])
      return <Story />
    },
  ],
}

export default preview
