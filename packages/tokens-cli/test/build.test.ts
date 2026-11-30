import { mkdtemp, readdir, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { build } from '../src/build.ts'

let dir: string
const put = (name: string, value: unknown) => writeFile(join(dir, name), JSON.stringify(value))
const color = (tokens: Record<string, unknown>) => ({ color: { $type: 'color', ...tokens } })

beforeEach(async () => {
  dir = await mkdtemp(join(tmpdir(), 'tokens-cli-'))
  await put('tokens.config.json', {
    base: ['base.json'],
    themes: { dark: ['dark.json'], light: ['light.json'] },
  })
  await put('base.json', { space: { $type: 'dimension', sm: { $value: '4px' } } })
  await put('dark.json', color({ accent: { $value: '#ffffff' } }))
  await put('light.json', color({ accent: { $value: '#000000' } }))
})
afterEach(() => rm(dir, { recursive: true, force: true }))

const run = () => build(join(dir, 'tokens.config.json'))

describe('build', () => {
  it('writes every platform', async () => {
    await run()
    expect((await readdir(join(dir, 'dist'))).sort()).toEqual([
      'Tokens.swift',
      'index.d.ts',
      'index.js',
      'native.d.ts',
      'native.js',
      'tokens.css',
    ])
  })

  it('rejects themes with different tokens', async () => {
    await put('light.json', color({ other: { $value: '#000000' } }))
    await expect(run()).rejects.toThrow('Missing: color.accent. Extra: color.other.')
  })

  it('rejects broken references', async () => {
    await put('dark.json', color({ accent: { $value: '{color.nope}' } }))
    await expect(run()).rejects.toThrow()
  })

  it('rejects a theme that redefines a base token', async () => {
    await put('dark.json', { space: { $type: 'dimension', sm: { $value: '8px' } } })
    await expect(run()).rejects.toThrow('redefines the base token "space.sm"')
  })

  it('rejects an unknown default theme', async () => {
    await put('tokens.config.json', { themes: { dark: ['dark.json'] }, defaultTheme: 'nope' })
    await expect(run()).rejects.toThrow('not defined: "nope"')
  })
})
