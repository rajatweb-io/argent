import { defineConfig } from 'tsup'

// Two entries, one package: the web components and the React Native ones.
// Argent itself stays external so an app has one copy of each package.
export default defineConfig([
  {
    entry: { index: 'src/web/index.ts', styles: 'src/web/styles.css' },
    format: ['esm'],
    target: 'es2022',
    dts: { entry: { index: 'src/web/index.ts' } },
    external: ['react', 'react-dom', '@rajatweb/argent', '@rajatweb/tokens'],
    banner: { js: "'use client';" },
    clean: true,
  },
  {
    entry: { native: 'src/native/index.ts' },
    format: ['esm'],
    target: 'es2022',
    dts: { entry: { native: 'src/native/index.ts' } },
    external: [
      'react',
      'react-native',
      'react-native-svg',
      '@rajatweb/argent-native',
      '@rajatweb/tokens',
    ],
  },
])
