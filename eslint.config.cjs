export default [
  {
    files: ['**/*.js', '**/*.jsx'],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: 'module',
      ecmaFeatures: { jsx: true },
    },
    env: { browser: true, es2021: true, node: true },
    plugins: { react: require('eslint-plugin-react') },
    rules: {
      'react/prop-types': 'off',
    },
  },
];
