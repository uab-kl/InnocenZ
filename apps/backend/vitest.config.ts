import { defineConfig } from 'vitest/config';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  plugins: [tsconfigPaths()],
  test: {
    // `src/**`, not `src/features/**`: the first shared rule to get a test lives
    // in `src/util`, and the narrower glob simply found no test file and exited
    // 0. ⚠️ With `passWithNoTests: true` below, a test outside the glob does not
    // fail the run — it reports success having executed nothing, which is the
    // worst possible outcome for a security rule.
    include: ['src/**/*.test.ts'],
    environment: 'node',
    globals: true,
    passWithNoTests: true,
    /**
     * `src/env.ts` validates `process.env` at MODULE LOAD, so every test that
     * transitively imports it died during collection ("Invalid environment
     * variables", 0 tests) wherever there is no `.env` — which is every CI run.
     * Only what env.ts requires; vitest sets NODE_ENV itself.
     *
     * Deliberately fake, and a dead address. They OVERRIDE a developer's
     * repo-root `.env` for the test run, so a test that forgets to mock the
     * database fails loudly instead of reaching the shared one.
     */
    env: {
      JWT_PRIVATE_KEY: 'test-only-not-a-key',
      JWT_PUBLIC_KEY: 'test-only-not-a-key',
      POSTGRES_USER: 'test-only',
      POSTGRES_PASSWORD: 'test-only',
      POSTGRES_HOST: 'localhost',
      POSTGRES_PORT: '1',
      POSTGRES_DB: 'test-only',
      DATABASE_URL: 'postgres://test-only:test-only@localhost:1/test-only',
    },
  },
});
