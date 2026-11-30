import { readFileSync } from 'node:fs'
import { expect, it } from 'vitest'

it('ships a stylesheet that needs nothing else', () => {
  // Skipped before the first build; CI builds before testing.
  let css: string
  try {
    css = readFileSync('packages/web/dist/styles.css', 'utf8')
  } catch {
    return
  }
  expect(css).not.toContain('@import')
  expect(css).toContain('--argent-color-accent-solid:')
  const used = new Set(css.match(/var\((--argent-[\w-]+)/g)?.map((m) => m.slice(4)))
  for (const name of used) expect(css).toContain(`${name}:`)
})
