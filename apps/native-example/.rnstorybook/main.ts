import type { StorybookConfig } from '@storybook/react-native'

const main: StorybookConfig = {
  stories: [
    '../../../packages/native/src/**/*.stories.tsx',
    '../../../packages/fitness/src/native/**/*.stories.tsx',
  ],
  deviceAddons: ['@storybook/addon-ondevice-controls', '@storybook/addon-ondevice-actions'],
}

export default main
