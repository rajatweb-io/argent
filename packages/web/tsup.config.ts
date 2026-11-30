import { defineConfig } from 'tsup'

export default defineConfig({
  entry: { index: 'src/index.ts', styles: 'src/styles.css' },
  format: ['esm', 'cjs'],
  target: 'es2022',
  dts: {
    entry: { index: 'src/index.ts' },
    compilerOptions: { paths: { '@rajatweb/argent-core': ['../core/src/index.ts'] } },
  },
  noExternal: ['@rajatweb/argent-core', '@rajatweb/tokens'],
  banner: { js: "'use client';" },
  clean: true,
})
