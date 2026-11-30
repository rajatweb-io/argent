import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import StyleDictionary from 'style-dictionary'
import type { Config, Token, TokenSet, TokenType } from './types.ts'
import { withAlpha } from './values.ts'

type Json = Record<string, unknown>

const TYPES = new Set<string>([
  'color',
  'dimension',
  'duration',
  'cubicBezier',
  'fontFamily',
  'fontWeight',
  'number',
  'shadow',
])

function alphaOf(token: object): number | undefined {
  const { $extensions } = token as { $extensions?: Record<string, { alpha?: number }> }
  return $extensions?.['io.rajatweb']?.alpha
}

function merge(target: Json, source: Json): Json {
  for (const [key, value] of Object.entries(source)) {
    const current = target[key]
    const bothObjects =
      current !== null &&
      typeof current === 'object' &&
      !Array.isArray(current) &&
      value !== null &&
      typeof value === 'object' &&
      !('$value' in value)
    target[key] = bothObjects ? merge(current as Json, value as Json) : structuredClone(value)
  }
  return target
}

async function readTokens(cwd: string, files: string[]): Promise<Json> {
  const result: Json = {}
  for (const file of files) {
    merge(result, JSON.parse(await readFile(resolve(cwd, file), 'utf8')) as Json)
  }
  return result
}

function paths(node: Json, prefix: string[] = []): string[] {
  if ('$value' in node) return [prefix.join('.')]
  return Object.entries(node).flatMap(([key, child]) =>
    key.startsWith('$') ? [] : paths(child as Json, [...prefix, key]),
  )
}

/** Resolves references and alpha for one merged token tree. */
async function resolveTokens(tokens: Json): Promise<Token[]> {
  const dictionary = new StyleDictionary({
    usesDtcg: true,
    log: { verbosity: 'silent', errors: { brokenReferences: 'throw' } },
    tokens: structuredClone(tokens) as never,
    hooks: {
      transforms: {
        alpha: {
          type: 'value',
          transitive: true,
          filter: (token) => alphaOf(token) !== undefined,
          transform: (token) => withAlpha(String(token.$value), alphaOf(token)!),
        },
      },
    },
    platforms: { all: { transforms: ['alpha'] } },
  })
  await dictionary.hasInitialized
  const { allTokens } = await dictionary.getPlatformTokens('all')

  return allTokens.map((token) => {
    const type = String(token.$type)
    if (!TYPES.has(type)) {
      throw new Error(`Token "${token.path.join('.')}" has unsupported type "${type}"`)
    }
    return {
      path: token.path,
      type: type as TokenType,
      value: token.$value as unknown,
      original: token.original.$value as unknown,
      alpha: alphaOf(token),
    }
  })
}

export async function loadTokens(config: Config, cwd: string): Promise<TokenSet> {
  const base = await readTokens(cwd, config.base)
  const basePaths = new Set(paths(base))
  const set: TokenSet = { base: await resolveTokens(base), themes: {} }

  let expected: string[] | undefined
  for (const [name, files] of Object.entries(config.themes)) {
    const theme = await readTokens(cwd, files)
    const own = paths(theme).sort()

    const clash = own.find((path) => basePaths.has(path))
    if (clash) throw new Error(`Theme "${name}" redefines the base token "${clash}"`)

    expected ??= own
    const missing = expected.filter((path) => !own.includes(path))
    const extra = own.filter((path) => !expected!.includes(path))
    if (missing.length || extra.length) {
      throw new Error(
        `Theme "${name}" does not match the other themes. Missing: ${missing.join(', ') || 'none'}. Extra: ${extra.join(', ') || 'none'}.`,
      )
    }

    const resolved = await resolveTokens(merge(structuredClone(base), theme))
    const ownPaths = new Set(own)
    set.themes[name] = resolved.filter((token) => ownPaths.has(token.path.join('.')))
  }
  return set
}
