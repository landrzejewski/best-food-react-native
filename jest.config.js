module.exports = {
  preset: '@react-native/jest-preset',
  // Preset wyłącza z transformacji cały node_modules poza pakietami RN, a te
  // biblioteki publikują ESM-a, którego Jest nie zrozumie bez przepuszczenia
  // przez babel.
  transformIgnorePatterns: [
    'node_modules/(?!((jest-)?react-native|@react-native(-community)?' +
      '|@react-navigation|react-native-screens|react-native-safe-area-context' +
      '|react-native-svg|react-native-heroicons' +
      '|@reduxjs|redux|react-redux|immer|reselect)/)',
  ],
};
