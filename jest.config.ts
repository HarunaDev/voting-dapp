module.exports = {
    preset: 'ts-jest',
    testEnvironment: 'node',
    roots: ['<rootDir>/anchor/tests'],
    testMatch: ['**/*.test.ts', '**/*.spec.ts'],
    moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
    collectCoverageFrom: [
      'anchor/tests/**/*.{ts,tsx}',
      '!anchor/tests/**/*.d.ts',
    ],
    transform: {
      '^.+\\.tsx?$': [
        'ts-jest',
        {
          tsconfig: {
            esModuleInterop: true,
            allowSyntheticDefaultImports: true,
          }
        }
      ]
    },
    testTimeout: 30000,
    transformIgnorePatterns: [
      'node_modules/(?!(anchor-bankrun)/)'
    ]
  };