import js from '@eslint/js'
import vue from 'eslint-plugin-vue'
import globals from 'globals'

// the same rules the Vue CLI setup used: the recommended JavaScript set plus vue3-essential
export default [
  { ignores: ['dist/**'] },
  js.configs.recommended,
  ...vue.configs['flat/essential'],
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser, ...globals.node },
    },
  },
]
