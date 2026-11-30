import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    projects: [
      { test: { name: 'tokens', include: ['packages/tokens*/test/**/*.test.ts'] } },
      {
        test: {
          name: 'web',
          environment: 'jsdom',
          include: ['packages/web/{src,test}/**/*.test.{ts,tsx}'],
          setupFiles: ['packages/web/test/setup.ts'],
        },
      },
      {
        test: { name: 'native', include: ['packages/native/{src,test}/**/*.test.ts'] },
      },
    ],
  },
})
