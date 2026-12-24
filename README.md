# Argent

An open-source design system for React and React Native: accessible components with a signature layer of glass and glow.

| Package                   | For                            | Published |
| ------------------------- | ------------------------------ | --------- |
| `@rajatweb/argent`        | React on the web               | Yes       |
| `@rajatweb/argent-native` | React Native                   | Yes       |
| `@rajatweb/tokens`        | Design tokens, both platforms  | Yes       |
| `@rajatweb/tokens-cli`    | Token compiler                 | Yes       |
| `@rajatweb/argent-core`   | Shared prop types and defaults | No        |

Nothing is on npm yet; v0.1 is in progress. Website: [ui.rajatweb.io](https://ui.rajatweb.io). Try it: [web](https://storybook.rajatweb.io) and [React Native](https://storybook.rajatweb.io/native/).

## Web

Built on Radix UI.

```tsx
import '@rajatweb/argent/styles.css'
import { GlowButton, ThemeToggle } from '@rajatweb/argent'

<GlowButton size="lg" pulse onClick={start}>Start a project</GlowButton>
<ThemeToggle />
```

To apply a saved theme before first paint, inline `themeScript` in `<head>`.

## React Native

Needs React Native 0.76 or later with the New Architecture.

```tsx
import { ArgentProvider, GlowButton } from '@rajatweb/argent-native'

;<ArgentProvider theme="system">
  <GlowButton size="lg" pulse onPress={start}>
    Start a project
  </GlowButton>
</ArgentProvider>
```

## Metal

Argent is silver, so everything is made of it. Choose a metal and a finish once:

```tsx
<ArgentProvider metal="sterling" finish="satin" corners="round" maker="Ag">
  <Salver label="Workout">
    <Plate label="Sets" size="2x2">
      …
    </Plate>
    <Plate label="Heart rate" size="2x1" tone="contrast" status="error">
      …
    </Plate>
    <Plate label="Streak" tone="accent">
      …
    </Plate>
  </Salver>
  <Hallmark />
</ArgentProvider>
```

| Prop      | Values                                       |
| --------- | -------------------------------------------- |
| `metal`   | `fine` `britannia` `sterling` `coin` `gold`  |
| `finish`  | `satin` `brushed` `mirror`                   |
| `pairing` | `mixed` `bright` `dark`                      |
| `accent`  | `rose` `vermeil` `coral` `mint` `sky` `none` |
| `corners` | `round` `square` `chamfer` `scoop`           |

Also `cornerSize`, `groove`, `texture`, `patina` and `maker`. Everything on a plate takes colours that suit its metal, and controls take the opposite metal. Put each status in words too: `status` only draws it.

On React Native the shine stays still. Install `react-native-svg` alongside Argent. The hallmark is decorative, not an assay mark.

## Components

Every component below is on web and React Native, except ThemeToggle, which is web only.

- **Metal:** Salver, Plate, TimerRing, Hallmark, ArgentProvider
- **Core:** Accordion, Badge, Button, Checkbox, Dialog, IconButton, Input, Popover, RadioGroup, Select, Switch, Tabs, Textarea, Toast, Tooltip
- **Signature:** GlowButton, ThemeToggle

Values report through `onValueChange`, `onCheckedChange` and `onOpenChange` on both platforms. On React Native, Select opens a bottom sheet and Tooltip opens on a long press.

## Fitness

`@rajatweb/argent-fitness` holds training components built on Argent, used by Repwise: NumberStepper (web and native) and SetLogger (native), with RestTimer, MetricTile, ProgressRing and SyncBadge to follow. Web imports from the package root plus `@rajatweb/argent-fitness/styles.css`; React Native imports from `@rajatweb/argent-fitness/native`. They take values and callbacks only and know nothing about the app's data. See `packages/fitness/README.md`.

## How it fits together

```
tokens (JSON) ──► tokens-cli ──► CSS variables ──► web
                            └──► native theme ───► native
core (prop types, defaults) ─────► both
fitness (web + native entries) ──► built on web and native
```

- **Shared:** tokens, prop names, defaults and the component manifest.
- **Separate:** rendering. Web uses the DOM and CSS; native uses React Native primitives. Lint rules stop either from importing the other. Event props follow each platform (`onClick`, `onPress`).

## Develop

```bash
nvm use
npm install
npm run build
npm run storybook   # web, http://localhost:6006; choose metal, finish, corners and surface in the toolbar
npm run storybook:native   # native on a device, press i for the iOS simulator
npm run storybook:native-web   # native in a browser, http://localhost:6007
npm run docs        # the website, http://localhost:3010 (run build:storybook once for its native demos)
npm run example     # native demo app
npm test             # unit, native and Storybook tests
```

The Storybook tests need a browser once: `npx playwright install chromium`. They run every story with an axe check: on the page in both themes, then on a silver and an oxidised plate.

Storybook and the example app read component source directly, so edits appear without a rebuild. Rebuild after changing tokens: `npm run build:tokens`.

### Add a component

1. Put the shared props and defaults in `packages/core/src`.
2. Add it to `packages/core/src/manifest.ts` with its platforms. Tests fail until each listed package exports it.
3. Build it in `packages/web` (component, CSS, stories, test) and, if listed, in `packages/native`.
4. Run `npm run changeset`.

### Release

`@rajatweb/argent`, `@rajatweb/argent-native` and `@rajatweb/tokens` always share one version. Run `npm run version-packages`, merge to `main`, then start the Release workflow by hand.
