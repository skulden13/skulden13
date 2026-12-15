module.exports = {
  root: true,
  env: { browser: true, es2022: true, node: true },
  extends: [
    'airbnb',
    'airbnb/hooks',
    'plugin:@typescript-eslint/recommended',
    'prettier',
  ],
  parser: '@typescript-eslint/parser',
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  settings: {
    react: { version: 'detect' },
    'import/resolver': { typescript: true },
  },
  ignorePatterns: ['dist/', 'node_modules/'],
  rules: {
    // The automatic JSX runtime does not require importing React.
    'react/react-in-jsx-scope': 'off',
    'react/jsx-uses-react': 'off',
    'react/jsx-filename-extension': ['error', { extensions: ['.tsx'] }],
    // FSD slices expose named exports through their public index.ts APIs.
    'import/prefer-default-export': 'off',
    'import/extensions': ['error', 'ignorePackages', { ts: 'never', tsx: 'never' }],
    'import/no-extraneous-dependencies': [
      'error',
      {
        devDependencies: ['vite.config.ts', '*.config.*', '.eslintrc.cjs'],
      },
    ],
  },
  overrides: [
    {
      files: ['**/*.ts', '**/*.tsx'],
      rules: {
        // TypeScript handles these checks, including type-only declarations.
        'no-undef': 'off',
        'no-unused-vars': 'off',
        'no-use-before-define': 'off',
        '@typescript-eslint/no-use-before-define': ['error', { functions: false }],
        'react/prop-types': 'off',
        'react/require-default-props': 'off',
      },
    },
  ],
};
