import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('countdown：倒计时、正计时、控制与自定义展示', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);

  const basic = page.locator('#basic');
  const countdown = basic.locator('[aria-label="活动倒计时"]');
  await expect(countdown).toHaveAttribute('aria-live', 'polite');
  await expect(countdown).toContainText('剩余');
  await expect(countdown).toContainText('结束');
  await expect(countdown).toHaveText(/剩余\d{2} 天 \d{2}:\d{2}:\d{2}结束/);
  await captureStep(page, testInfo, '01-basic');

  const countup = basic.locator('[aria-label="已运行时间"]');
  await expect(countup).toHaveText(/^\d{2}:\d{2}:\d{2}$/);
  const before = await countup.textContent();
  await expect(countup).not.toHaveText(before ?? '', { timeout: 3_000 });

  const controls = page.locator('#controls');
  await expect(controls.locator('.u-countdown')).toHaveCount(1);
  await expect(controls.getByRole('button', { name: '暂停' })).toBeEnabled();
  await controls.getByRole('button', { name: '暂停' }).click();
  await expect(controls.getByRole('button', { name: '继续' })).toBeEnabled();
  await captureStep(page, testInfo, '02-controls');

  const segments = page.locator('#segments');
  await expect(segments.locator('.u-countdown')).toHaveCount(1);
  await expect(segments.getByText('活动剩余时间')).toHaveCount(1);
  await captureStep(page, testInfo, '03-segments');

  const roll = page.locator('#roll');
  await expect(roll.locator('.u-countdown')).toHaveCount(1);
  await expect(roll.getByText('距直播开始')).toHaveCount(1);
  await captureStep(page, testInfo, '04-roll');

  expect(errors).toEqual([]);
});

test('countdown：日期/字符串目标、结束、暂停重启与受控暴露', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);

  const coverage = page.locator('#coverage');
  await expect(coverage.locator('#countdown-date')).toHaveText(/^\d{2}:\d{2}:\d{2}$/);
  await expect(coverage.locator('#countdown-string')).toHaveText(/^\d{2}:\d{2}:\d{2}$/);
  await expect(coverage.locator('#countdown-finish-state')).toHaveText('finished');
  await captureStep(page, testInfo, '05-date-string-finish', { selector: '#coverage' });

  const manual = coverage.locator('#countdown-manual');
  await coverage.locator('#countdown-start').click();
  await expect(manual).toHaveText(/\d{2}:\d{2}:\d{2}/);
  await coverage.locator('#countdown-retarget').click();
  await expect(manual).toHaveText(/\d{2}:\d{2}:\d{2}/);
  await coverage.locator('#countdown-pause').click();
  await coverage.locator('#countdown-restart').click();
  await expect(manual).toHaveText(/\d{2}:\d{2}:\d{2}/);
  await captureStep(page, testInfo, '06-manual-controls', { selector: '#coverage' });

  const controls = page.locator('#controls');
  await controls.getByRole('button', { name: '重新开始' }).click();
  await expect(controls.getByRole('button', { name: '暂停' })).toBeEnabled();
  await captureStep(page, testInfo, '07-controls-replay', { selector: '#controls' });

  expect(errors).toEqual([]);
});
