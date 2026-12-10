import type { StorybookConfig } from '@storybook/react-native-web-vite'

// The React Native components, drawn in a browser by react-native-web so they can be
// shared as a link. `npm run storybook:native` runs them on a phone.
const config: StorybookConfig = {
  stories: [
    '../../../packages/native/src/**/*.stories.tsx',
    '../../../packages/fitness/src/native/**/*.stories.tsx',
  ],
  addons: ['@storybook/addon-docs'],
  framework: '@storybook/react-native-web-vite',
  core: { disableTelemetry: true },
  viteFinal: (vite) => ({
    ...vite,
    resolve: {
      ...vite.resolve,
      alias: [
        ...(Array.isArray(vite.resolve?.alias)
          ? vite.resolve.alias
          : Object.entries(vite.resolve?.alias ?? {}).map(([find, replacement]) => ({
              find,
              replacement: replacement as string,
            }))),
        // react-native-svg asks for this React Native module; react-native-web has its own.
        {
          find: '@react-native/assets-registry/registry',
          replacement: 'react-native-web/dist/modules/AssetRegistry',
        },
      ],
      conditions: ['argent-source', 'module', 'browser', 'development|production'],
    },
  }),
}

export default config
