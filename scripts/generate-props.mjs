// Reads every component's props from the source, so the site cannot go out of date.
import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import ts from 'typescript'

const root = fileURLToPath(new URL('..', import.meta.url))

function readProps(pkg) {
  const configFile = `${root}packages/${pkg}/tsconfig.json`
  const parsed = ts.getParsedCommandLineOfConfigFile(
    configFile,
    {},
    {
      ...ts.sys,
      onUnRecoverableConfigFileDiagnostic(diagnostic) {
        throw new Error(ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n'))
      },
    },
  )
  const entry = `${root}packages/${pkg}/src/index.ts`
  const program = ts.createProgram([entry], parsed.options)
  const checker = program.getTypeChecker()
  const exports = checker.getExportsOfModule(
    checker.getSymbolAtLocation(program.getSourceFile(entry)),
  )
  const result = {}

  for (const symbol of exports) {
    const match = /^(\w+)Props$/.exec(symbol.name)
    if (!match) continue
    const type = checker.getDeclaredTypeOfSymbol(checker.getAliasedSymbol(symbol))
    result[match[1]] = type
      .getProperties()
      .filter((prop) =>
        prop.declarations?.some((d) => {
          const file = d.getSourceFile().fileName
          return file.startsWith(`${root}packages/`) && !file.includes('/node_modules/')
        }),
      )
      .map((prop) => {
        const declaration = prop.declarations[0]
        const propType = checker.getTypeOfSymbolAtLocation(prop, declaration)
        const optional = Boolean(prop.flags & ts.SymbolFlags.Optional)
        const printed = checker.typeToString(
          optional ? checker.getNonNullableType(propType) : propType,
          undefined,
          ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.InTypeAlias,
        )
        const tag = prop.getJsDocTags(checker).find((t) => t.name === 'default')
        return {
          name: prop.name,
          type: printed.replaceAll('"', "'"),
          required: !optional,
          default: tag ? ts.displayPartsToString(tag.text) : null,
          description: ts.displayPartsToString(prop.getDocumentationComment(checker)),
        }
      })
      .sort((a, b) => Number(b.required) - Number(a.required) || a.name.localeCompare(b.name))
  }
  return result
}

const out = `${root}apps/docs/src/generated`
await mkdir(out, { recursive: true })
await writeFile(
  `${out}/props.json`,
  JSON.stringify({ web: readProps('web'), native: readProps('native') }, null, 2),
)
