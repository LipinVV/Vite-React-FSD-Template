module.exports = {
  root: true,

  parser: '@typescript-eslint/parser',

  plugins: [
    '@typescript-eslint',
    'import',
    'boundaries'
  ],

  extends: [
    'eslint:recommended',
    'plugin:@typescript-eslint/recommended'
  ],

  settings: {
    'import/resolver': {
      typescript: {}
    },

    'boundaries/elements': [
      { type: 'app', pattern: 'src/app/*' },
      { type: 'pages', pattern: 'src/pages/*' },
      { type: 'widgets', pattern: 'src/widgets/*' },
      { type: 'features', pattern: 'src/features/*' },
      { type: 'entities', pattern: 'src/entities/*' },
      { type: 'shared', pattern: 'src/shared/*' }
    ]
  },

  rules: {
    'import/no-internal-modules': [
      'error',
      {
        forbid: [
          '**/ui/**',
          '**/model/**',
          '**/api/**'
        ]
      }
    ],

    'boundaries/element-types': [
      'error',
      {
        default: 'disallow',
        rules: [
          { from: 'app', allow: ['pages', 'widgets', 'features', 'entities', 'shared'] },
          { from: 'pages', allow: ['widgets', 'features', 'entities', 'shared'] },
          { from: 'widgets', allow: ['features', 'entities', 'shared'] },
          { from: 'features', allow: ['entities', 'shared'] },
          { from: 'entities', allow: ['shared'] },
          { from: 'shared', allow: ['shared'] }
        ]
      }
    ],

    'import/no-cycle': 'error'
  }
}