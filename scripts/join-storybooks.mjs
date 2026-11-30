// Puts the React Native Storybook at /native/ of the web one, so both share one address,
// and removes the build machine's folder names from everything that will be public.
import { cp, readdir, readFile, rm, writeFile } from 'node:fs/promises'
import { homedir } from 'node:os'
import { join } from 'node:path'

const dist = 'apps/storybook/dist'

await rm(join(dist, 'native'), { recursive: true, force: true })
await cp('apps/native-storybook/dist', join(dist, 'native'), { recursive: true })

const hidden = [process.cwd(), homedir()]
for (const entry of await readdir(dist, { recursive: true, withFileTypes: true })) {
  if (!entry.isFile() || !/\.(js|mjs|json|html|css|map|txt)$/.test(entry.name)) continue
  const file = join(entry.parentPath, entry.name)
  const text = await readFile(file, 'utf8')
  const clean = hidden.reduce((result, path) => result.replaceAll(path, ''), text)
  if (clean !== text) await writeFile(file, clean)
}
