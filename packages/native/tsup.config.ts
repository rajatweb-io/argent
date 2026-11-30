import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  target: 'es2022',
  dts: { compilerOptions: { paths: { '@rajatweb/argent-core': ['../core/src/index.ts'] } } },
  external: ['react', 'react-native', '@rajatweb/tokens'],
  noExternal: ['@rajatweb/argent-core'],
  clean: true,
})
