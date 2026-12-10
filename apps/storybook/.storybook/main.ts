import { fileURLToPath } from 'node:url'
import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  stories: [
    '../../../packages/web/src/**/*.stories.tsx',
    '../../../packages/fitness/src/web/**/*.stories.tsx',
  ],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-vitest'],
  framework: '@storybook/react-vite',
  // Follows types into @rajatweb/argent-core, which the default docgen cannot.
  typescript: {
    reactDocgen: 'react-docgen-typescript',
    reactDocgenTypescriptOptions: {
      tsconfigPath: fileURLToPath(new URL('../../../packages/web/tsconfig.json', import.meta.url)),
      include: ['../../packages/web/src/**/*.tsx', '../../packages/fitness/src/web/**/*.tsx'],
      shouldExtractLiteralValuesFromEnum: true,
      shouldRemoveUndefinedFromOptional: true,
      propFilter: (prop) => !/node_modules\/@types\/react/.test(prop.parent?.fileName ?? ''),
    },
  },
  core: { disableTelemetry: true },
  // Read component source directly, so edits show up without a build.
  viteFinal: (vite) => ({
    ...vite,
    resolve: {
      ...vite.resolve,
      conditions: ['argent-source', 'module', 'browser', 'development|production'],
    },
  }),
}

export default config
