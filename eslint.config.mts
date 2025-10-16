import js from '@eslint/js';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import type { TSESLint } from '@typescript-eslint/utils';
import { default as _json } from '@eslint/json';
import markdown from '@eslint/markdown';
import { defineConfig } from 'eslint/config';
import stylistic from '@stylistic/eslint-plugin';
import unicorn from 'eslint-unicorn';

const json = 'default' in _json ? (_json.default as typeof _json) : _json;

export default defineConfig([
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts}'],
    plugins: { js },
    extends: [
      js.configs.recommended,
      tseslint.configs.strictTypeChecked,
      tseslint.configs.stylisticTypeChecked,
      unicorn.configs['flat/recommended'],
      stylistic.configs.customize({
        commaDangle: 'never',
        indent: 2,
        semi: true
      })
    ],
    languageOptions: {
      globals: globals.node,
      parserOptions: { projectService: true } as TSESLint.ParserOptions
    }
  },
  { rules: { 'unicorn/expiring-todo-comments': 'off' } },
  { files: ['**/*.json'], plugins: { json }, language: 'json/json', extends: [json.configs.recommended] },
  { files: ['**/*.jsonc'], plugins: { json }, language: 'json/jsonc', extends: [json.configs.recommended] },
  { files: ['**/*.json5'], plugins: { json }, language: 'json/json5', extends: [json.configs.recommended] },
  { files: ['**/*.md'], plugins: { markdown }, language: 'markdown/gfm', extends: [markdown.configs.recommended] }
]);
