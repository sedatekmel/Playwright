// @ts-check
import { defineConfig, devices, firefox,chromium } from '@playwright/test';
import { trace } from 'console';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  timeout: 100 * 1000,
  expect: {
    timeout: 5000,
  },
  reporter: 'html',
  use: {
    browserName: 'chromium',
    headless: false,
    screenshot: 'on',
    trace: 'retain-on-failure', // trace: 'retain-on-failure' --> Sadece hata olunca,  trace: 'on' --> her koşulda
  },
});
module.exports = config

