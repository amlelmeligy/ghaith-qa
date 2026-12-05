import { test, expect } from '@playwright/test';

// General smoke checks that work on any page of the site.
// Add a page here to run every check on it as well.
const PAGES = ['/'];

for (const path of PAGES) {
  test.describe(`page ${path}`, () => {
    test('opens without a server error', async ({ page }) => {
      const response = await page.goto(path);
      expect(response, 'no response from the server').not.toBeNull();
      expect(response!.status()).toBeLessThan(400);
    });

    test('has a page title', async ({ page }) => {
      await page.goto(path);
      await expect(page).toHaveTitle(/\S+/);
    });

    test('has no JavaScript errors', async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (err) => errors.push(err.message));
      await page.goto(path);
      await page.waitForLoadState('networkidle');
      expect(errors).toEqual([]);
    });

    test('has no broken images', async ({ page }) => {
      await page.goto(path);
      await page.waitForLoadState('networkidle');
      const broken = await page.$$eval('img', (imgs) =>
        imgs
          .filter((img) => img.complete && img.naturalWidth === 0)
          .map((img) => img.getAttribute('src')),
      );
      expect(broken).toEqual([]);
    });

    test('does not scroll sideways', async ({ page }) => {
      await page.goto(path);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow).toBeLessThanOrEqual(1);
    });
  });
}
