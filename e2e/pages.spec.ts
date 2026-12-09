import { test, expect } from '@playwright/test';
import { readdirSync, readFileSync } from 'node:fs';

// Every component and composition doc page must render its own heading, with no page error and no console error.
// The heading check matters: an unknown address renders the Overview page.
const pages = (dir: string, prefix = '') =>
  readdirSync(dir)
    .filter((f) => f.endsWith('.mdx') && f !== 'index.mdx')
    .map((f) => prefix + f.replace(/\.mdx$/, ''));
const slugs = [...pages('docs/components'), ...pages('docs/compositions', 'compositions/')];

for (const slug of slugs) {
  test(`${slug} page renders without errors`, async ({ page }) => {
    const file = slug.startsWith('compositions/') ? `docs/${slug}.mdx` : `docs/components/${slug}.mdx`;
    const heading = readFileSync(file, 'utf8').match(/^# (.+)$/m)![1].replaceAll('`', '');
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    await page.goto(slug);
    await expect(page.getByRole('heading', { level: 1, name: heading, exact: true })).toBeVisible();
    expect(errors).toEqual([]);
  });
}
