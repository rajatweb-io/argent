import { registerRootComponent } from 'expo'

// `npm run storybook` sets this. Metro leaves Storybook out of the bundle otherwise.
const App =
  process.env.EXPO_PUBLIC_STORYBOOK === 'true'
    ? require('./.rnstorybook').default
    : require('./App').default

registerRootComponent(App)
