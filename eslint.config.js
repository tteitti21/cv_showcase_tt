import js from '@eslint/js';
import eslintPluginReact from 'eslint-plugin-react';
import eslintPluginPrettier from 'eslint-plugin-prettier';
import eslintConfigPrettier from 'eslint-config-prettier';
import parserTypescript from '@typescript-eslint/parser';
import eslintPluginTypescript from '@typescript-eslint/eslint-plugin';
import eslintPluginImport from 'eslint-plugin-import';

export default [
  {
    ignores: ['node_modules', 'dist'],
  },
  js.configs.recommended,
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        Atomics: 'readonly',
        SharedArrayBuffer: 'readonly',
        console: 'readonly',
      },
      parser: parserTypescript,
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    plugins: {
      react: eslintPluginReact,
      '@typescript-eslint': eslintPluginTypescript,
      prettier: eslintPluginPrettier,
      import: eslintPluginImport,
    },
    settings: {
      react: {
        version: 'detect',
      },
      'import/resolver': {
        node: {
          extensions: ['.js', '.jsx', '.ts', '.tsx'],
        },
      },
    },
    rules: {
      'prettier/prettier': 'error',
      'no-undef': 'warn',
      'no-param-reassign': 'off',
      camelcase: 'warn',
      eqeqeq: 'warn',
      'no-shadow': 'off',
      'no-return-assign': 'off',
      'prefer-destructuring': 'warn',
      'max-len': ['warn', { code: 200 }],
      'getter-return': 'warn',
      'consistent-return': 'warn',
      'no-unused-expressions': 'warn',
      'no-unused-vars': 'warn',
      'no-await-in-loop': 'off',
      'no-restricted-syntax': 'off',
      'no-use-before-define': [
        'warn',
        { functions: false, classes: false, variables: false },
      ],
      'class-methods-use-this': 'off',
      'no-loop-func': 'warn',
      'linebreak-style': 'off',
      quotes: ['warn', 'single', { avoidEscape: true }],
      'react/function-component-definition': 'off',
      'react/no-unstable-nested-components': 'off',
      'react/jsx-filename-extension': 'off',
      'react/jsx-curly-brace-presence': 'off',
      'react/jsx-boolean-value': 'off',
      'object-curly-spacing': ['warn', 'always'],
      'import/extensions': [
        'error',
        'ignorePackages',
        {
          js: 'never',
          jsx: 'never',
          ts: 'never',
          tsx: 'never',
        },
      ],
      'padded-blocks': ['warn', 'never'],
      'comma-dangle': 'warn',
      indent: 'warn',
      'no-trailing-spaces': 'warn',
      'react/no-array-index-key': 'off',
      'react/jsx-no-bind': [
        'error',
        {
          allowFunctions: true,
          allowArrowFunctions: true,
        },
      ],
    },
  },
  eslintConfigPrettier, // Disables conflicting ESLint rules
];
