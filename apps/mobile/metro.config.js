// Metro config: lets the app import plain-TS data from packages/shared,
// which sits outside this folder. `@shared/*` is resolved from tsconfig paths.
const path = require('node:path')
const { getDefaultConfig } = require('expo/metro-config')

const config = getDefaultConfig(__dirname)

config.watchFolders = [path.resolve(__dirname, '../../packages/shared')]

module.exports = config
