import { test, expect, type Locator } from '@playwright/test';

const parts = (root: Locator) => ({
  slides: root.locator('.hds-carousel__slide'),
  dots: root.locator('.hds-carousel__dot'),
  prev: root.getByRole('button', { name: 'Previous slide' }),
  next: root.getByRole('button', { name: 'Next slide' }),
});

test('slide: perView sets the page count, arrows scroll, ends disable', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('carousel');
  const { slides, dots, prev, next } = parts(page.getByTestId('carousel-hero'));
  await expect(dots).toHaveCount(4); // 6 slides, 3 per view
  await expect(prev).toBeDisabled();
  await expect(slides.nth(3)).toHaveAttribute('inert', '');
  await next.click();
  await expect(dots.nth(1)).toHaveAttribute('aria-current', 'true');
  await expect(slides.nth(3)).not.toHaveAttribute('inert');
  await expect(slides.nth(0)).toHaveAttribute('inert', '');
  await dots.nth(3).click();
  await expect(dots.nth(3)).toHaveAttribute('aria-current', 'true');
  await expect(next).toBeDisabled();
  await page.setViewportSize({ width: 600, height: 800 });
  await expect(dots).toHaveCount(6);
});

test('peek: the current slide follows the arrows to the last slide', async ({ page }) => {
  await page.goto('carousel');
  const { slides, dots, next } = parts(page.getByTestId('carousel-peek'));
  for (let i = 1; i < 4; i++) {
    await next.click();
    await expect(dots.nth(i)).toHaveAttribute('aria-current', 'true');
  }
  await expect(slides.nth(3)).toHaveAttribute('data-current', 'true');
  await expect(next).toBeDisabled();
});

for (const effect of ['stack', 'fade']) {
  test(`${effect}: a drag of more than 40px changes the slide`, async ({ page }) => {
    await page.goto('carousel');
    const root = page.getByTestId(`carousel-${effect}`);
    const { slides } = parts(root);
    const track = root.locator('.hds-carousel__track');
    await track.scrollIntoViewIfNeeded();
    const box = (await track.boundingBox())!;
    const x = box.x + box.width / 2;
    const y = box.y + box.height / 2;
    const drag = async (dx: number) => {
      await page.mouse.move(x, y);
      await page.mouse.down();
      await page.mouse.move(x + dx, y, { steps: 4 });
      await page.mouse.up();
    };
    await drag(-20);
    await expect(slides.nth(0)).toHaveAttribute('data-current', 'true');
    await drag(-120);
    await expect(slides.nth(1)).toHaveAttribute('data-current', 'true');
    await drag(120);
    await expect(slides.nth(0)).toHaveAttribute('data-current', 'true');
  });
}

test('autoplay: advances, stops under the pointer, and the button pauses it', async ({ page }) => {
  await page.goto('carousel');
  const root = page.getByTestId('carousel-autoplay');
  const { dots } = parts(root);
  const current = root.locator('[data-current]');
  await root.scrollIntoViewIfNeeded();
  await page.mouse.move(0, 0);
  await expect(dots.nth(1)).toHaveAttribute('aria-current', 'true');
  await root.getByRole('button', { name: 'Pause autoplay' }).click();
  await page.mouse.move(0, 0);
  const paused = (await current.getAttribute('aria-label'))!;
  await page.waitForTimeout(2000);
  await expect(current).toHaveAttribute('aria-label', paused);
  await root.getByRole('button', { name: 'Start autoplay' }).click();
  await page.waitForTimeout(2000); // the pointer is still over the carousel
  await expect(current).toHaveAttribute('aria-label', paused);
  await page.mouse.move(0, 0);
  await expect(current).not.toHaveAttribute('aria-label', paused);
});

test('autoplay: reduced motion does not start it', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('carousel');
  await expect(page.getByTestId('carousel-autoplay').getByRole('button', { name: 'Start autoplay' })).toBeVisible();
});

test('one page: no controls', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto('carousel');
  await expect(page.getByTestId('carousel-single').locator('.hds-carousel__controls')).toHaveCount(0);
});
