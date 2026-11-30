import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  target: 'es2022',
  dts: { resolve: ['@rajatweb/argent-core'] },
  external: ['react', 'react-native', '@rajatweb/tokens'],
  noExternal: ['@rajatweb/argent-core'],
  clean: true,
})
