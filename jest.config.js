
export default {
  testEnvironment: 'node',

  transform: {},

  testMatch: [
    '**/tests/**/*.test.js'
  ],

  collectCoverageFrom: [
    'src/toNumber.js',
    'src/filter.js',
    'src/chunk.js',
    'src/isEmpty.js',
    'src/add.js',
    'src/countBy.js',
    'src/reduce.js',
    'src/every.js',
    'src/defaultTo.js',
    'src/slice.js',
    '!src/.internal/**'
  ],

  coverageDirectory: 'coverage',

  coverageReporters: [
    'text',
    'text-summary',
    'lcov',
    'html'
  ],

  verbose: true
};
