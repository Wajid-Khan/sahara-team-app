module.exports = {
  presets: ['@react-native/babel-preset'],
  plugins: [
    // If you need worklets, keep this; otherwise remove
    'react-native-worklets/plugin',
  ].filter(Boolean),
};
