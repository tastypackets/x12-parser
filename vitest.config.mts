import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    globals: true,
    coverage: {
      provider: 'v8',
      include: ['lib/**/*.ts'],
      exclude: ['lib/types.ts'],
      clean: true,
      thresholds: {
        lines: 100,
        statements: 100,
        branches: 100,
        functions: 100,
      },
    },
    mockReset: true,
    alias: {
      '@/': new URL('./lib/', import.meta.url).pathname, 
    },
  },
});
