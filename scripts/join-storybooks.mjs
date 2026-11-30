// Puts the React Native Storybook at /native/ of the web one, so both share one address.
import { cp, rm } from 'node:fs/promises'

await rm('apps/storybook/dist/native', { recursive: true, force: true })
await cp('apps/native-storybook/dist', 'apps/storybook/dist/native', { recursive: true })
