import { expect, test } from '@playwright/test';

test('application loads', async ({ page }) => {
  const runtimeErrors: string[] = [];
  page.on('pageerror', error => runtimeErrors.push(error.message));

  await page.goto('/');
  await page.waitForTimeout(100);
  expect(runtimeErrors).toEqual([]);
  await expect(page.locator('app-shell')).toBeVisible();
});
