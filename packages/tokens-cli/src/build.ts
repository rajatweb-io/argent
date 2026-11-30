import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { formatCss } from './formats/css.ts'
import { formatNative, formatTs } from './formats/js.ts'
import { formatSwift } from './formats/swift.ts'
import { loadTokens } from './load.ts'
import type { Config, TokenSet } from './types.ts'

export async function readConfig(file: string): Promise<Config> {
  const raw = JSON.parse(await readFile(file, 'utf8')) as Partial<Config>
  const config: Config = {
    prefix: raw.prefix ?? 'tokens',
    swiftName: raw.swiftName ?? 'Tokens',
    base: raw.base ?? [],
    themes: raw.themes ?? {},
    defaultTheme: raw.defaultTheme ?? Object.keys(raw.themes ?? {})[0] ?? '',
    auto: raw.auto,
    outDir: raw.outDir ?? 'dist',
    platforms: raw.platforms ?? ['css', 'ts', 'native', 'swift'],
  }
  for (const theme of [config.defaultTheme, config.auto?.theme]) {
    if (theme !== undefined && !config.themes[theme]) {
      throw new Error(`Config refers to a theme that is not defined: "${theme}"`)
    }
  }
  const unknown = config.platforms.find((p) => !['css', 'ts', 'native', 'swift'].includes(p))
  if (unknown) throw new Error(`Unknown platform "${unknown}"`)
  return config
}

/** Output file contents by name, without touching the disk. */
export function formatAll(set: TokenSet, config: Config): Record<string, string> {
  const files: Record<string, string> = {}
  for (const platform of config.platforms) {
    if (platform === 'css') files['tokens.css'] = formatCss(set, config)
    if (platform === 'swift') files[`${config.swiftName}.swift`] = formatSwift(set, config)
    if (platform === 'ts' || platform === 'native') {
      const stem = platform === 'ts' ? 'index' : 'native'
      const { js, dts } = (platform === 'ts' ? formatTs : formatNative)(set, config)
      files[`${stem}.js`] = js
      files[`${stem}.d.ts`] = dts
    }
  }
  return files
}

/** Builds every platform in the config and returns the paths written. */
export async function build(configFile: string): Promise<string[]> {
  const cwd = dirname(resolve(configFile))
  const config = await readConfig(configFile)
  const files = formatAll(await loadTokens(config, cwd), config)
  const outDir = resolve(cwd, config.outDir)
  await mkdir(outDir, { recursive: true })
  const written: string[] = []
  for (const [name, content] of Object.entries(files)) {
    await writeFile(resolve(outDir, name), content)
    written.push(resolve(outDir, name))
  }
  return written
}
