import { defineConfig, globalIgnores } from 'eslint/config';
import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import globals from 'globals';
import eslintConfigPrettier from 'eslint-config-prettier';

const eslintConfig = defineConfig([
  globalIgnores(['node_modules/**', 'dist/**', 'docs/**', 'coverage/**']),

  {
    files: ['**/*.{js,mjs,cjs,ts}'],
    extends: [js.configs.recommended, ...tseslint.configs.recommended],
    languageOptions: {
      globals: globals.node,
    },
    // this code below created for handling lint error in .src\app.ts (56:53)
    // express error handling middleware must use all four parameters (err, req, res, next)
    rules: {
      '@typescript-eslint/no-unused-vars': [
        'error',
        {
          argsIgnorePattern: '^_',
        },
      ],
    },
  },

  eslintConfigPrettier,
]);

export default eslintConfig;
