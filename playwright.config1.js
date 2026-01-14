// @ts-check
import { defineConfig, devices, firefox } from '@playwright/test';
import { trace } from 'console';
import { permission } from 'process';

/**
 * @see https://playwright.dev/docs/test-configuration
 */
const config = ({
  testDir: './tests',
  retries:1, // flaky durumunda 1 kez retry yapar .
  workers:3,// paralel çalıştırmada atanan worker sayısı
  timeout: 30 * 1000,
  expect: {
    timeout: 5000,
  },
  reporter: 'html',
  projects: [

    {
      name: 'Safari',
      use: {
        browserName: 'webkit',
        headless: true,
        screenshot: 'off',
        trace: 'on',
        ...devices['iPhone 15 Pro Max'] //tanımlı cihaz boyutlarında açılır tarayıcı . Responsive testleri için.
        
      }
    },
    {
      name: 'Chrome',
      use: {
        browserName: 'chromium',
        headless: false,
        screenshot: 'on',
        video:'retain-on-failure',
        ignoreHttpsErrors:true, //SSL sertifikası hatasını yoksay
        permissions:['geolocation'], //coğrafi konum izni verir tarayıcıya
        trace: 'retain-on-failure',
       // viewport: { width: 720, height: 720 } //belirlenen spesifik ölçülere göre açılır tarayıcı,

      }
    }
  ]
});
module.exports = config

