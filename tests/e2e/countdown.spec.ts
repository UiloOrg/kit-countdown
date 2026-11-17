import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('countdown：渲染剩余时间', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');

  const countdown = page.locator('.u-countdown');
  await expect(countdown).toBeVisible();
  await expect(countdown).toContainText('天');
  await expect(countdown).toHaveText(/^\d{2} 天 \d{2}:\d{2}:\d{2}$/);
  await captureStep(page, testInfo, '01-entry');

  const before = await countdown.textContent();
  await expect(countdown).not.toHaveText(before ?? '', { timeout: 3_000 });
  await captureStep(page, testInfo, '02-result');
  expect(errors).toEqual([]);
});
