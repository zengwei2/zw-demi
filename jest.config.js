module.exports = {
  testEnvironment: 'jsdom',
  transform: {
    '^.+\\.js$': 'babel-jest',
  },
  transformIgnorePatterns: ['/node_modules/(?!vue-demi)'],
  moduleFileExtensions: ['js', 'json', 'vue'],
  testMatch: ['**/tests/**/*.spec.js'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
    '^vue-demi$': '<rootDir>/tests/__mocks__/vue-demi.js',
  },
};
