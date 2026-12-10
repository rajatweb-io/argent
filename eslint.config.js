import js from '@eslint/js'
import prettier from 'eslint-config-prettier'
import reactHooks from 'eslint-plugin-react-hooks'
import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default defineConfig([
  globalIgnores([
    '**/.next',
    '**/out',
    '**/next-env.d.ts',
    'apps/docs/public/native',
    '**/storybook.requires.ts',
    '**/dist-storybook',
    '**/dist',
    'coverage',
    '**/.expo',
  ]),
  {
    files: ['**/*.{ts,tsx,js,cjs,mjs}'],
    extends: [js.configs.recommended, tseslint.configs.recommended],
    languageOptions: { globals: globals.node },
  },
  {
    files: ['packages/{web,native,fitness}/**/*.{ts,tsx}', 'apps/**/*.{ts,tsx}'],
    extends: [reactHooks.configs.flat.recommended],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ['**/*.cjs', 'apps/native-example/index.ts'],
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  },
  {
    // The two platforms share code only through core.
    files: ['packages/web/**', 'packages/core/**', 'packages/fitness/src/{web,core}/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        { patterns: ['react-native*', '@rajatweb/argent-native*'] },
      ],
    },
  },
  {
    files: ['packages/native/**', 'packages/core/**', 'packages/fitness/src/{native,core}/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        { patterns: ['react-dom*', 'radix-ui*', '@rajatweb/argent', '@rajatweb/argent/*'] },
      ],
    },
  },
  {
    files: ['packages/core/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        { patterns: ['react*', 'radix-ui*', '@rajatweb/argent', '@rajatweb/argent-native*'] },
      ],
    },
  },
  prettier,
])
