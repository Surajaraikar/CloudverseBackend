module.exports = {
  moduleFileExtensions: ['js', 'json', 'ts'],
  rootDir: '.',
  testEnvironment: 'node',
  testMatch: ['<rootDir>/src/**/*spec.ts'],
  transform: {
    '^.+\\.(t|j)s$': [
      'ts-jest',
      {
        'ts-jest': {
          diagnostics: {
            ignoreCodes: ['TS151001'],
          },
          tsconfig: '<rootDir>/tsconfig.build.json',
        },
      },
    ],
  }, // collectCoverage: true,
  coveragePathIgnorePatterns: [
    'node_modules',
    'enums',
    'entities',
    '@generated',
    'interfaces',
    'dto',
    '.module.ts',
    '<rootDir>/src/app/main.ts',
    '.mock.ts',
  ],
  moduleNameMapper: {
    '@common(.*)$': '<rootDir>/src/common/$1',
    '@generated(.*)$': '<rootDir>/src/@generated/$1',
    '@utils(.*)$': '<rootDir>/src/utils/$1',
    '@modules(.*)$': '<rootDir>/src/modules/$1',
    '@configs(.*)$': '<rootDir>/src/configs/$1',
  },
  verbose: false,
  testTimeout: 100000,
}
