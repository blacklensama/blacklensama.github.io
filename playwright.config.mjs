import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 60000,
  expect: { timeout: 20000 },
  workers: 2,
  use: {
    baseURL: process.env.BLOG_TEST_URL || 'http://127.0.0.1:1313',
    headless: true,
    channel: process.env.BLOG_BROWSER_CHANNEL || undefined,
    viewport: { width: 1280, height: 900 },
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
});
