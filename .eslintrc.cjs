module.exports = {
  root: true,
  env: {
    browser: true,
    es2022: true,
    node: true,
  },
  extends: ['eslint:recommended', 'plugin:vue/vue3-recommended'],
  parserOptions: {
    ecmaVersion: 'latest',
    sourceType: 'module',
  },
  rules: {
    'vue/multi-word-component-names': 'off',
    'no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
    // Vuetify's data-table intentionally uses dotted slot names
    // (#item.designation, #item.monthly_salary_package, etc.) to target a
    // specific column. eslint-plugin-vue's valid-v-slot rule parses the
    // text after the dot as an (invalid) slot modifier, which is a false
    // positive against this specific, well-documented Vuetify pattern —
    // not an actual bug in the templates that use it.
    'vue/valid-v-slot': 'off',
  },
}
