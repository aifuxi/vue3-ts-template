import css from '@eslint/css'
import js from '@eslint/js'
import json from '@eslint/json'
import markdown from '@eslint/markdown'
import stylistic from '@stylistic/eslint-plugin'
import { defineConfig } from 'eslint/config'
import checkFile from 'eslint-plugin-check-file'
import pluginVue from 'eslint-plugin-vue'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import vueParser from 'vue-eslint-parser'

const sourceFiles = ['**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx,vue}']
const namedFiles = [
  '*.{js,mjs,cjs,ts,mts,cts,jsx,tsx,vue,css,json,md,html,svg,png}',
  '{src,tests,public}/**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx,vue,css,json,md,html,svg,png}',
]

export default defineConfig([
  {
    ignores: [
      '.husky/_/**',
      '.idea/**',
      'coverage/**',
      'dist/**',
      'dist-ssr/**',
      'node_modules/**',
      'package-lock.json',
      'playwright-report/**',
      'test-results/**',
    ],
  },
  {
    files: ['**/*.{html,svg,png}'],
    plugins: {
      'check-file': checkFile,
    },
    processor: 'check-file/eslint-processor-check-file',
  },
  {
    files: namedFiles,
    ignores: ['AGENTS.md', 'README.md'],
    plugins: {
      'check-file': checkFile,
    },
    rules: {
      'check-file/filename-naming-convention': [
        'error',
        {
          '**/*.vue': 'PASCAL_CASE',
          '**/*.{jsx,tsx}': 'KEBAB_CASE',
          '*.{js,mjs,cjs,ts,mts,cts,css,json,md,html,svg,png}': 'KEBAB_CASE',
          '{src,tests,public}/**/*.{js,mjs,cjs,ts,mts,cts,css,json,md,html,svg,png}': 'KEBAB_CASE',
        },
        {
          ignoreMiddleExtensions: true,
        },
      ],
      'check-file/folder-naming-convention': [
        'error',
        {
          'public/**/': 'KEBAB_CASE',
          'src/**/': 'KEBAB_CASE',
          'tests/**/': 'KEBAB_CASE',
        },
      ],
    },
  },
  {
    ...js.configs.recommended,
    files: sourceFiles,
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
      },
    },
  },
  ...tseslint.configs.recommendedTypeChecked.map(config => ({
    ...config,
    files: ['**/*.{ts,mts,cts,tsx}'],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
      },
    },
  })),
  ...pluginVue.configs['flat/recommended'].map(config => ({
    ...config,
    files: ['**/*.vue'],
  })),
  {
    files: ['**/*.vue'],
    languageOptions: {
      parser: vueParser,
      parserOptions: {
        extraFileExtensions: ['.vue'],
        parser: tseslint.parser,
        projectService: true,
        sourceType: 'module',
        tsconfigRootDir: import.meta.dirname,
      },
    },
    rules: {
      'vue/html-indent': ['error', 2],
      'vue/max-attributes-per-line': [
        'error',
        {
          multiline: 1,
          singleline: 3,
        },
      ],
      'vue/multi-word-component-names': 'off',
    },
  },
  {
    ...stylistic.configs.customize({
      commaDangle: 'always-multiline',
      indent: 2,
      jsx: false,
      quotes: 'single',
      semi: false,
    }),
    files: sourceFiles,
  },
  ...markdown.configs.recommended,
  {
    files: ['**/*.css'],
    language: 'css/css',
    plugins: { css },
    rules: {
      ...css.configs.recommended.rules,
      'css/no-important': 'off',
      'css/no-invalid-properties': 'off',
    },
  },
  {
    files: ['**/*.json'],
    language: 'json/json',
    plugins: { json },
    rules: json.configs.recommended.rules,
  },
  {
    files: ['tsconfig*.json'],
    language: 'json/jsonc',
    plugins: { json },
    rules: json.configs.recommended.rules,
  },
])
