import { test, expect } from '@playwright/test';

// Behavior Base UI does not provide: the first enabled tab opens, and a wide row scrolls.

test('the first enabled tab is open, and hidden content stays in the page', async ({ page }) => {
  await page.goto('tabs');
  const demo = page.locator('.hds-tabs', { has: page.getByRole('tablist', { name: 'Disabled demo' }) });

  await expect(demo.getByRole('tab', { name: 'Details' })).toHaveAttribute('aria-selected', 'true');
  await expect(demo.getByText('Overview panel.')).toBeHidden();
  await expect(demo.getByText('Overview panel.')).toBeAttached();
});

test('a wide tab row scrolls to the focused tab', async ({ page }) => {
  await page.goto('tabs');
  const list = page.getByRole('tablist', { name: 'Overflow demo' });

  expect(await list.evaluate((el) => el.scrollWidth > el.clientWidth)).toBe(true);
  expect(await list.evaluate((el) => el.scrollHeight > el.clientHeight)).toBe(false);
  await list.getByRole('tab').first().focus();
  await page.keyboard.press('End');
  await expect(list.getByRole('tab').last()).toBeInViewport({ ratio: 1 });
  expect(await list.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
});
