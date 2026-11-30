import { componentsFor } from '@rajatweb/argent-core'
import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'

// React Native cannot be imported under Node, so this reads the entry file instead.
it('exports exactly the native components in the manifest', () => {
  const source = readFileSync(new URL('../src/index.ts', import.meta.url), 'utf8')
  const exported = [...source.matchAll(/export \{ ([A-Z]\w+),[^}]*\} from '\.\/[\w/]+'/g)].map(
    (m) => m[1],
  )
  expect(exported.sort()).toEqual(componentsFor('native'))
})
