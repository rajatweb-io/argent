import '@rajatweb/argent/styles.css'
import {
  ArgentProvider,
  Plate,
  Salver,
  setTheme,
  type BaseMetal,
  type Corners,
  type Finish,
  type ThemePreference,
} from '@rajatweb/argent'
import type { Preview } from '@storybook/react-vite'
import './preview.css'

const preview: Preview = {
  tags: ['autodocs'],
  parameters: { layout: 'centered', a11y: { test: 'error' } },
  globalTypes: {
    metal: {
      description: 'Metal',
      toolbar: {
        title: 'Metal',
        icon: 'paintbrush',
        items: ['fine', 'britannia', 'sterling', 'coin', 'gold'],
        dynamicTitle: true,
      },
    },
    finish: {
      description: 'Finish',
      toolbar: { title: 'Finish', items: ['satin', 'brushed', 'mirror'], dynamicTitle: true },
    },
    surface: {
      description: 'Preview core components on a plate',
      toolbar: { title: 'Surface', items: ['page', 'plate', 'oxidised plate'], dynamicTitle: true },
    },
    corners: {
      description: 'Corners',
      toolbar: {
        title: 'Corners',
        items: ['round', 'square', 'chamfer', 'scoop'],
        dynamicTitle: true,
      },
    },
    theme: {
      description: 'Argent theme',
      toolbar: {
        title: 'Theme',
        icon: 'contrast',
        items: ['dark', 'light', 'system'],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: {
    metal: 'sterling',
    finish: 'brushed',
    corners: 'round',
    surface: import.meta.env.STORYBOOK_SURFACE ?? 'page',
    theme: import.meta.env.STORYBOOK_THEME ?? 'dark',
  },
  decorators: [
    (Story, { globals, parameters, title }) =>
      parameters.metalProvider === false ? (
        <Story />
      ) : (
        <ArgentProvider
          metal={globals.metal as BaseMetal}
          finish={globals.finish as Finish}
          corners={globals.corners as Corners}
        >
          {title.startsWith('Core/') && globals.surface !== 'page' ? (
            <Salver
              label="Preview"
              rowHeight={120}
              style={{ width: 'min(620px, calc(100vw - 48px))' }}
            >
              <Plate
                label="Surface"
                tone={globals.surface === 'plate' ? 'base' : 'contrast'}
                style={{ gridColumn: '1 / -1', padding: 32 }}
              >
                <Story />
              </Plate>
            </Salver>
          ) : (
            <Story />
          )}
        </ArgentProvider>
      ),
  ],
  // A loader runs before the story renders, so nothing is measured mid-transition.
  loaders: [
    ({ globals }) => {
      setTheme(globals.theme as ThemePreference, { persist: false })
      return {}
    },
  ],
}

export default preview
