import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    include: ['test/**/*.e2e-spec.ts'],
    environment: 'node',
    testTimeout: 10000,
    hookTimeout: 10000,
    env: {
      DATABASE_PATH: ':memory:',
    },
  },
});

// INSTALL "test:e2e": "vitest run --config vitest.config.e2e.ts"