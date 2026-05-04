import {
  test,
  expect,
  type Page,
  type BrowserContext,
} from '@playwright/test';
import { getTranslations } from './utils/translations';
import { switchToLocale, runAccessibilityTests } from './utils/helpers';

test.describe.configure({ mode: 'serial' });

let page: Page;
let context: BrowserContext;
let translations: ReturnType<typeof getTranslations>;

test.beforeAll(async ({ browser }, testInfo) => {
  context = await browser.newContext();
  page = await context.newPage();

  const locale = testInfo.project.name;
  translations = getTranslations(locale);

  await page.goto('/');
  await page.getByRole('button', { name: 'Enter' }).click();
  await switchToLocale(page, locale);
});

test.afterAll(async () => {
  await context.close();
});

test('should display the page title', async () => {
  await page
    .getByRole('link', { name: translations.sidebar.myScorecard })
    .click();
  await expect(
    page.getByRole('heading', { name: translations.page.title }),
  ).toBeVisible();
});

test('should show the create button', async () => {
  await expect(
    page.getByRole('button', { name: translations.table.create }),
  ).toBeVisible();
});

test('should show empty state when no scorecards exist', async () => {
  await expect(page.getByText(translations.table.noData)).toBeVisible();
});

test('accessibility', async ({}, testInfo) => {
  await runAccessibilityTests(page, testInfo);
});
