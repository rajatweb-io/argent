import { defineConfig } from 'tsup'

export default defineConfig({
  entry: { index: 'src/index.ts', styles: 'src/styles.css' },
  format: ['esm', 'cjs'],
  target: 'es2022',
  dts: { entry: { index: 'src/index.ts' }, resolve: ['@rajatweb/argent-core'] },
  noExternal: ['@rajatweb/argent-core', '@rajatweb/tokens'],
  banner: { js: "'use client';" },
  clean: true,
})
