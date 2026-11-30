import { componentsFor } from '@rajatweb/argent-core'
import { expect, it } from 'vitest'
import * as web from '../src/index'

it('exports exactly the web components in the manifest', () => {
  const exported = Object.keys(web).filter((name) => /^[A-Z]/.test(name))
  expect(exported.sort()).toEqual(componentsFor('web'))
})
