import pluginJs from '@eslint/js';
import globals from 'globals';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';

const OFF = 0;
const WARN = 1;
const ERROR = 2;

const tsRules = {
  ...tsPlugin.configs.recommended.rules,
  '@typescript-eslint/no-unused-vars': [WARN, {
    argsIgnorePattern: '^_',
    varsIgnorePattern: '^_',
    caughtErrorsIgnorePattern: '^_'
  }],
  '@typescript-eslint/explicit-function-return-type': OFF,
  '@typescript-eslint/no-explicit-any': OFF,
  '@typescript-eslint/no-non-null-assertion': OFF
};

export default [
  { ignores: ['**/node_modules/**', '**/dist/**', '.next/**'] },
  pluginJs.configs.recommended,
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node
      },
      parser: tsParser,
      parserOptions: {
        ecmaFeatures: { jsx: true },
        ecmaVersion: "latest",
        sourceType: "module"
      }
    },
    rules: {
      'no-unused-vars': OFF,
      ...tsRules
    }
  }
];
