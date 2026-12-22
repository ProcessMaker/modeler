process.env.TZ = 'America/Toronto';

module.exports = {
  testEnvironment: 'jsdom',
  moduleFileExtensions: ['js', 'json', 'vue'],
  transform: {
    '^.+\\.vue$': '@vue/vue3-jest',
    '^.+\\.jsx?$': 'babel-jest',
    '.+\\.(css|styl|less|sass|scss|png|jpg|ttf|woff|woff2)$': 'jest-transform-stub',
    '\\.svg$': '<rootDir>/fileTransformer.js',
    '\\.yml$': '<rootDir>/fileTransformer.js',
  },
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '^js-yaml-loader\\!@fortawesome/(.*)\\.yml$': '<rootDir>/node_modules/@fortawesome/$1.yml',
    '@fortawesome/fontawesome-free/metadata/icons\\.yml\\?raw$': '<rootDir>/tests/mocks/iconsYamlRaw.js',
    '^vue-inline-svg$': '<rootDir>/src/components/common/InlineSvg.vue',
    '@processmaker/vue-form-elements/dist/vue-form-elements.css': 'identity-obj-proxy',
    '@processmaker/vue-form-elements$': '<rootDir>/../vue-form-elements/src/components/new_index.js',
    '@processmaker/screen-builder$': '<rootDir>/../screen-builder/src/components/index.js',
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
  },
  testMatch: [
    '**/tests/unit/**/*.spec.(js|jsx|ts|tsx)',
  ],
  transformIgnorePatterns: [
    'node_modules/(?!(@fortawesome|@chantouchsek/validatorjs|maska|@processmaker/vue-form-elements|@processmaker/screen-builder|@ckpack/vue-color)/)',
  ],
  setupFiles: ['<rootDir>/tests/setup.js'],
  testEnvironmentOptions: {
    url: 'http://localhost/',
    customExportConditions: ['node', 'node-addons'],
  },
  collectCoverage: false,
  coverageDirectory: 'jest-coverage',
};
