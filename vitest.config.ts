import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    projects: [
      {
        test: { name: 'tokens', include: ['packages/{tokens,tokens-cli,core}/test/**/*.test.ts'] },
      },
      {
        test: {
          name: 'web',
          environment: 'jsdom',
          include: ['packages/web/{src,test}/**/*.test.{ts,tsx}'],
          setupFiles: ['packages/web/test/setup.ts'],
        },
      },
      {
        test: { name: 'native', include: ['packages/native/test/**/*.test.ts'] },
      },
      {
        test: { name: 'fitness', include: ['packages/fitness/test/**/*.test.ts'] },
      },
      {
        test: {
          name: 'fitness-web',
          environment: 'jsdom',
          include: ['packages/fitness/src/web/**/*.test.{ts,tsx}'],
          setupFiles: ['packages/web/test/setup.ts'],
        },
      },
    ],
  },
})
