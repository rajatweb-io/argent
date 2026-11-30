// The site shows the React Native demos by framing the browser Storybook.
import { access, cp, rm } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const from = `${root}apps/storybook/dist/native`
const to = `${root}apps/docs/public/native`

try {
  await access(from)
  await rm(to, { recursive: true, force: true })
  await cp(from, to, { recursive: true })
} catch {
  console.warn('React Native demos are missing. Run `npm run build:storybook` first.')
}
