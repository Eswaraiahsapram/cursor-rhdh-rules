import { defineConfig } from '@playwright/test';

const appMode = process.env.APP_MODE || 'legacy';
const startCommand =
  appMode === 'legacy' ? 'yarn start:legacy' : 'yarn start';
const baseConfig = 'app-config.yaml';

const LOCALES = ['en', 'de', 'es', 'fr', 'it', 'ja'];
const FRONTEND_PORT_BASE = 3000;
const BACKEND_PORT_BASE = 7007;
const testConfigDir = 'e2e-tests/test_yamls';

export default defineConfig({
  timeout: 2 * 60 * 1000,
  expect: { timeout: 5000 },

  webServer: process.env.PLAYWRIGHT_URL
    ? []
    : LOCALES.map((locale, i) => ({
        command: `${startCommand} --config ${baseConfig} --config ${testConfigDir}/app-config-e2e-${locale}.yaml`,
        url: `http://localhost:${BACKEND_PORT_BASE + i}/.backstage/health/v1/readiness`,
        timeout: 120000,
        reuseExistingServer: false,
        cwd: __dirname,
      })),

  retries: process.env.CI ? 2 : 0,
  reporter: [
    ['html', { open: 'never', outputFolder: `e2e-test-report-${appMode}` }],
  ],

  use: {
    baseURL:
      process.env.PLAYWRIGHT_URL ?? `http://localhost:${FRONTEND_PORT_BASE}`,
    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
  },

  outputDir: `node_modules/.cache/e2e-test-results-${appMode}`,
  testDir: 'e2e-tests',

  projects: LOCALES.map((locale, i) => ({
    name: locale,
    use: {
      channel: 'chrome' as const,
      locale,
      baseURL: `http://localhost:${FRONTEND_PORT_BASE + i}`,
    },
  })),
});
