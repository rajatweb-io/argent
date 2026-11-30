import { addons } from 'storybook/manager-api'
import { create } from 'storybook/theming'

addons.setConfig({
  theme: create({
    base: 'dark',
    brandTitle: 'Argent for React Native',
    brandUrl: 'https://github.com/rajatweb-io/argent',
    brandTarget: '_blank',
    colorSecondary: '#8f7226',
    barSelectedColor: '#ffd76a',
  }),
})
