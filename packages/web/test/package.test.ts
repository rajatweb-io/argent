import { existsSync, readdirSync, readFileSync } from 'node:fs'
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
  // Variables that components set at runtime must have a fallback.
  const used = new Set(css.match(/var\((--argent-[\w-]+)\)/g)?.map((m) => m.slice(4, -1)))
  for (const name of used) expect(css).toContain(`${name}:`)
})

it.each(['web', 'native'])('does not leak private packages into the %s build', (name) => {
  const dist = `packages/${name}/dist`
  if (!existsSync(dist)) return
  for (const file of readdirSync(dist).filter((f) => /\.(c?js|d\.c?ts)$/.test(f))) {
    const source = readFileSync(`${dist}/${file}`, 'utf8')
    expect(source).not.toMatch(/from ['"](@rajatweb\/argent-core|\.)|require\(['"]@rajatweb/)
  }
})
