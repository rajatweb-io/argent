# argent-tokens

Design tokens for Argent, written once as JSON and compiled for web, React Native and Swift.

| Package                | What it is                                                   |
| ---------------------- | ------------------------------------------------------------ |
| `@rajatweb/tokens`     | The Argent tokens: dark and light themes with silver accents |
| `@rajatweb/tokens-cli` | The compiler, usable with any token files                    |

## Use the tokens

**Web.** Import the CSS once, then use the variables:

```ts
import '@rajatweb/tokens/css'
import { vars } from '@rajatweb/tokens'

const style = { color: vars.color.text.primary } // var(--argent-color-text-primary)
```

Dark is the default. With no `data-theme` attribute the page follows the system setting; set `data-theme="dark"` or `data-theme="light"` to choose. To rebrand, override variables on `:root` or on the element that has `data-theme`. Glows and soft fills are mixed from `--argent-color-accent-solid`, so they follow it:

```css
:root {
  --argent-color-accent-solid: #f472b6;
}
```

Also set `accent-hover`, `accent-active`, `accent-on` and `accent-text`, and check their contrast.

**React Native.** Lengths are numbers, durations are milliseconds and shadows are `boxShadow` strings (React Native 0.76+, New Architecture):

```ts
import { base, themes } from '@rajatweb/tokens/native'

const style = { padding: base.space[4], boxShadow: themes.dark.shadow.glow }
```

Font family is the bare name `DM Sans`; load it in the app first.

**Swift.** Add `dist/ArgentTokens.swift` to your target:

```swift
Text("Ready").foregroundStyle(ArgentTokens.Theme.dark.colorTextPrimary)
```

## Compile your own

```bash
npx tokens-cli build --config tokens.config.json
```

Token files use the [DTCG](https://www.designtokens.org) `$value` / `$type` format; see `packages/tokens` for a working example. Colours must be `#rrggbb` or `#rrggbbaa`. To derive a translucent colour, reference it and add `"$extensions": { "io.rajatweb": { "alpha": 0.5 } }`. Every theme must define the same tokens, and the build fails if they differ.

## Develop

```bash
nvm use
npm install
npm run build
npm test
```

The tests check WCAG AA contrast for both themes: 4.5:1 for text, 3:1 for control borders, focus rings and accent fills.
