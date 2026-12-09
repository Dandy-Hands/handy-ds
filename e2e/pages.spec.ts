import { test, expect } from '@playwright/test';
import { readdirSync, readFileSync } from 'node:fs';

// Every component doc page must render its own heading, with no page error and no console error.
// The heading check matters: an unknown address renders the Overview page.
const slugs = readdirSync('docs/components')
  .filter((f) => f.endsWith('.mdx') && f !== 'index.mdx')
  .map((f) => f.replace(/\.mdx$/, ''));

for (const slug of slugs) {
  test(`${slug} page renders without errors`, async ({ page }) => {
    const heading = readFileSync(`docs/components/${slug}.mdx`, 'utf8').match(/^# (.+)$/m)![1].replaceAll('`', '');
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    await page.goto(slug);
    await expect(page.getByRole('heading', { level: 1, name: heading, exact: true })).toBeVisible();
    expect(errors).toEqual([]);
  });
}
