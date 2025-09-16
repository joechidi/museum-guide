export default [
  {
    files: ['**/*.js', '**/*.jsx'],
    languageOptions: {
      ecmaVersion: 2020,
      sourceType: 'module',
      ecmaFeatures: { jsx: true },
    },
    env: { browser: true, es2021: true, node: true },
    plugins: { react: (await import('eslint-plugin-react')).default },
    rules: {
      'react/prop-types': 'off',
    },
  },
];
