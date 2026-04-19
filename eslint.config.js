import js from '@eslint/js'
import tseslint from 'typescript-eslint'
import importPlugin from 'eslint-plugin-import'
import prettierConfig from 'eslint-config-prettier'
import boundaries from 'eslint-plugin-boundaries'

export default [
  js.configs.recommended,
  ...tseslint.configs.recommended,

  {
    files: ['**/*.ts', '**/*.tsx'],

    plugins: {
      import: importPlugin,
      boundaries,
      prettierConfig,
    },

    settings: {
      'import/resolver': {
        typescript: {},
      },

      'boundaries/include': ['src/**/*'],
      'boundaries/alias': '@',

      'boundaries/elements': [
        { type: 'app', pattern: 'src/app/**' },
        { type: 'pages', pattern: 'src/pages/**' },
        { type: 'widgets', pattern: 'src/widgets/**' },
        { type: 'features', pattern: 'src/features/**' },
        { type: 'entities', pattern: 'src/entities/**' },
        { type: 'shared', pattern: 'src/shared/**' },
      ],
    },

    rules: {
      'boundaries/dependencies': [
        'error',
        {
          default: 'disallow',
          rules: [
            {
              from: { type: 'app' },
              allow: [
                { to: { type: 'pages' } },
                { to: { type: 'widgets' } },
                { to: { type: 'features' } },
                { to: { type: 'entities' } },
                { to: { type: 'shared' } },
              ],
            },
            {
              from: { type: 'pages' },
              allow: [
                { to: { type: 'widgets' } },
                { to: { type: 'features' } },
                { to: { type: 'entities' } },
                { to: { type: 'shared' } },
              ],
            },
            {
              from: { type: 'widgets' },
              allow: [
                { to: { type: 'features' } },
                { to: { type: 'entities' } },
                { to: { type: 'shared' } },
              ],
            },
            {
              from: { type: 'features' },
              allow: [{ to: { type: 'entities' } }, { to: { type: 'shared' } }],
            },
            { from: { type: 'entities' }, allow: [{ to: { type: 'shared' } }] },
            { from: { type: 'shared' }, allow: [{ to: { type: 'shared' } }] },
          ],
        },
      ],

      'import/no-internal-modules': 'off',

      'import/no-cycle': ['error', { maxDepth: 1 }],
    },
  },
  prettierConfig,
]
