// playwright.config.js
const { defineConfig, devices } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,

  expect: {
    timeout: 5000,
  },

  fullyParallel: true,
  retries: 1,

  reporter: [
    ['html', { open: 'always' }],
    ['list']
  ],

  use: {
    baseURL: 'https://the-internet.herokuapp.com',

    headless: true,
    viewport: { width: 1280, height: 720 },

    screenshot: 'on',
    video: 'on',
    trace: 'on-first-retry',
  },

  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});