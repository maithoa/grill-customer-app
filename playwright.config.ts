import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: false,
  forbidOnly: true,
  retries: 0,
  reporter: 'line',
  use: {
    baseURL: 'http://127.0.0.1:3100',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: [
    {
      command: 'node tests/e2e/events-api.stub.mjs',
      url: 'http://127.0.0.1:3101/events',
      reuseExistingServer: false,
      timeout: 30_000,
    },
    {
      command: 'npm run dev:app -- -p 3100',
      url: 'http://127.0.0.1:3100/events',
      reuseExistingServer: false,
      timeout: 120_000,
      env: {
        EVENTS_API_BASE_URL: 'http://127.0.0.1:3101',
        AUTH_SERVICE_URL: 'http://127.0.0.1:4999',
        NEXT_PUBLIC_AUTH_SERVICE_URL: 'http://127.0.0.1:4999',
        SUPABASE_URL: 'http://127.0.0.1:4999',
        SUPABASE_ANON_KEY: 'test-only-placeholder-key',
        NEXT_PUBLIC_SUPABASE_URL: 'http://127.0.0.1:4999',
        NEXT_PUBLIC_SUPABASE_ANON_KEY: 'test-only-placeholder-key',
        SESSION_SECRET: 'test-only-session-secret-12345678901234567890',
      },
    },
  ],
});
