import { defineConfig, devices } from '@playwright/test';

const porta = 4321;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: `http://127.0.0.1:${porta}/mpm/`,
    locale: 'pt-BR',
    trace: 'retain-on-failure',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  // Testa o site já compilado (rode `npm run build` antes de `npm test`).
  webServer: {
    command: `npm run preview -- --host 127.0.0.1 --port ${porta}`,
    url: `http://127.0.0.1:${porta}/mpm/`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
  },
});
