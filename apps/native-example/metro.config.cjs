const { getDefaultConfig } = require('expo/metro-config')
const { withStorybook } = require('@storybook/react-native/metro/withStorybook')

const config = withStorybook(getDefaultConfig(__dirname), {
  enabled: process.env.EXPO_PUBLIC_STORYBOOK === 'true',
  configPath: `${__dirname}/.rnstorybook`,
})
// Read component source directly, so edits show up without a build.
config.resolver.unstable_conditionNames = ['argent-source', 'require', 'react-native']

module.exports = config
