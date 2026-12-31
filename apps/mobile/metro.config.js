const path = require('path');
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');

const sharedRoot = path.resolve(__dirname, '../../packages/shared');

const config = {
  watchFolders: [sharedRoot],
  resolver: {
    extraNodeModules: {
      '@devvisual/shared': path.join(sharedRoot, 'src'),
    },
  },
};

module.exports = mergeConfig(getDefaultConfig(__dirname), config);
