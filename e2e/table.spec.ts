import { test, expect } from '@playwright/test';

// Table has no Base UI primitive: sort, selection, and the scroll region are its own behavior.

test('a sort button sorts numbers, keeps empty values last, and reverses', async ({ page }) => {
  await page.goto('table');
  const table = page.getByRole('table', { name: 'Sort demo' });
  const seats = table.locator('tbody td:last-child');
  const header = table.getByRole('columnheader', { name: 'Seats' });

  await header.getByRole('button').click();
  await expect(header).toHaveAttribute('aria-sort', 'ascending');
  await expect(seats).toHaveText(['4', '12', '100', '']);
  await header.getByRole('button').click();
  await expect(header).toHaveAttribute('aria-sort', 'descending');
  await expect(seats).toHaveText(['100', '12', '4', '']);
});

test('the header checkbox shows a partial selection and selects all rows', async ({ page }) => {
  await page.goto('table');
  const table = page.getByRole('table', { name: 'Selection demo' });
  const all = table.getByRole('checkbox', { name: 'Select all rows' });

  await table.getByRole('checkbox', { name: 'Select Ada' }).click();
  await expect(all).toHaveAttribute('aria-checked', 'mixed');
  await all.click();
  await expect(table.locator('tbody tr[data-selected]')).toHaveCount(4);
  await all.click();
  await expect(table.locator('tbody tr[data-selected]')).toHaveCount(0);
});

test('a wide table scrolls inside a focusable region', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 600 });
  await page.goto('table');
  await page.getByRole('table', { name: 'Cell demo' }).evaluate((el) => (el.style.minWidth = '60rem'));
  await expect(page.getByRole('region', { name: 'Cell demo' })).toHaveAttribute('tabindex', '0');
});
