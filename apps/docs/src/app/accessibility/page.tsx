import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'Accessibility' }

export default function Accessibility() {
  return (
    <article className="prose">
      <h1>Accessibility</h1>
      <p className="lead">What we test, and what we do not test yet.</p>
      <h2>Tested on every change</h2>
      <ul>
        <li>
          Each web story runs in Chromium with an axe check: on the page in both themes, and on a
          silver and an oxidised plate.
        </li>
        <li>
          Text contrast of at least 4.5:1 on every shade of every metal, under the strongest texture
          and patina.
        </li>
        <li>Keyboard use of buttons, fields, tabs, dialogs, popovers and lists on the web.</li>
        <li>Roles, names and states of the React Native components.</li>
      </ul>
      <h2>Built in</h2>
      <ul>
        <li>Web overlays and form controls use Radix UI for focus and keyboard behaviour.</li>
        <li>Movement stops when the device asks for reduced motion.</li>
        <li>Web styles support forced colours, such as Windows high contrast.</li>
        <li>Status always has a pattern or mark as well as a colour. You add the words.</li>
      </ul>
      <h2>Not tested yet</h2>
      <ul>
        <li>Screen readers by hand: VoiceOver, TalkBack and NVDA.</li>
        <li>React Native on an Android device.</li>
        <li>
          Axe cannot fully measure contrast over gradients, so the metal shades have their own
          tests.
        </li>
      </ul>
      <p>
        Found a barrier? <a href="https://github.com/rajatweb-io/argent/issues">Open an issue</a>.
      </p>
    </article>
  )
}
