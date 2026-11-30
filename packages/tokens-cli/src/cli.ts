import { relative } from 'node:path'
import { parseArgs } from 'node:util'
import { build } from './build.ts'

const HELP = `Usage: tokens-cli build [--config tokens.config.json]

Compiles design-token JSON (DTCG format) into CSS variables, TypeScript,
a React Native theme and Swift.

Options
  -c, --config  Config file (default: tokens.config.json)
  -h, --help    Show this help
`

/** Runs the CLI and returns its exit code. */
export async function run(argv: string[]): Promise<number> {
  try {
    const { values, positionals } = parseArgs({
      args: argv,
      allowPositionals: true,
      options: {
        config: { type: 'string', short: 'c', default: 'tokens.config.json' },
        help: { type: 'boolean', short: 'h', default: false },
      },
    })
    if (values.help) {
      console.log(HELP)
      return 0
    }
    if (positionals.length !== 1 || positionals[0] !== 'build') {
      console.error(HELP)
      return 1
    }
    for (const file of await build(values.config)) {
      console.log(`✓ ${relative(process.cwd(), file)}`)
    }
    return 0
  } catch (error) {
    console.error(`tokens-cli: ${error instanceof Error ? error.message : String(error)}`)
    return 1
  }
}
