const { getDefaultConfig } = require('expo/metro-config')

const config = getDefaultConfig(__dirname)
// Read component source directly, so edits show up without a build.
config.resolver.unstable_conditionNames = ['argent-source', 'require', 'react-native']

module.exports = config
