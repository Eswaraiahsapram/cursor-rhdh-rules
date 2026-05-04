import type { Page, TestInfo } from '@playwright/test';
import { expect } from '@playwright/test';

const localeDisplayNames: Record<string, string> = {
  de: 'Deutsch',
  es: 'Español',
  fr: 'Français',
  it: 'Italiano',
  ja: '日本語',
};

export async function switchToLocale(page: Page, locale: string) {
  if (locale === 'en') return;
  const displayName = localeDisplayNames[locale];
  if (!displayName) return;

  await page
    .getByTestId('sidebar-root')
    .getByRole('link', { name: 'Settings' })
    .click();
  await page.getByRole('combobox', { name: /language/i }).click();
  await page.getByRole('option', { name: displayName }).click();
  await page.goBack();
}

export async function runAccessibilityTests(page: Page, testInfo: TestInfo) {
  const AxeBuilder = (await import('@axe-core/playwright')).default;
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
    .analyze();

  await testInfo.attach('accessibility-scan', {
    body: JSON.stringify(results, null, 2),
    contentType: 'application/json',
  });

  const violations = results.violations.filter(
    v => !['known-false-positive'].includes(v.id),
  );
  expect(violations).toEqual([]);
}
