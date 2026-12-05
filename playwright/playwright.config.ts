import { defineConfig, devices } from '@playwright/test';

// The site under test. Set it before running, e.g. (PowerShell):
//   $env:BASE_URL = "https://your-ghaith-site.com"; npx playwright test
const baseURL = process.env.BASE_URL;
if (!baseURL) {
  throw new Error('BASE_URL is not set. Example: $env:BASE_URL = "https://your-ghaith-site.com"');
}

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  retries: 1,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL,
    locale: 'ar-SA',
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
});
