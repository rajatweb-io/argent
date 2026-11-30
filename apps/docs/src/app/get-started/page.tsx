import { Code } from '@/components/Code'
import { Platforms } from '@/components/Platforms'
import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Get started' }

export default function GetStarted() {
  return (
    <article className="prose">
      <h1>Get started</h1>
      <p className="callout">
        <strong>Argent is not on npm yet.</strong> These are the steps for v0.1. Until then, read
        the source on <a href="https://github.com/rajatweb-io/argent">GitHub</a>.
      </p>
      <Platforms
        web={
          <>
            <h2>Install</h2>
            <Code label="Install for web">npm install @rajatweb/argent</Code>
            <h2>Add the styles and a provider</h2>
            <p>Argent needs React 19. The stylesheet holds everything, tokens included.</p>
            <Code label="Set up for web">{`import '@rajatweb/argent/styles.css'
import { ArgentProvider } from '@rajatweb/argent'

export function App() {
  return (
    <ArgentProvider metal="sterling" finish="brushed">
      …
    </ArgentProvider>
  )
}`}</Code>
            <h2>Choose a theme</h2>
            <p>
              Pages follow the device setting. Set <code>data-theme</code> on the html element to
              choose, and inline <code>themeScript</code> in the head to restore a saved choice.
            </p>
            <Code label="Use a component">{`import { Button } from '@rajatweb/argent'

<Button onClick={save}>Save changes</Button>`}</Code>
          </>
        }
        native={
          <>
            <h2>Install</h2>
            <Code label="Install for React Native">
              npm install @rajatweb/argent-native react-native-svg
            </Code>
            <h2>Add a provider</h2>
            <p>Argent needs React Native 0.76 or later with the New Architecture.</p>
            <Code label="Set up for React Native">{`import { ArgentProvider } from '@rajatweb/argent-native'

export default function App() {
  return (
    <ArgentProvider theme="system" metal="sterling" finish="brushed">
      …
    </ArgentProvider>
  )
}`}</Code>
            <h2>Use a component</h2>
            <Code label="Use a component">{`import { Button } from '@rajatweb/argent-native'

<Button onPress={save}>Save changes</Button>`}</Code>
          </>
        }
      />
    </article>
  )
}
