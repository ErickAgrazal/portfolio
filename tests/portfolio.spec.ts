import { expect, test } from '@playwright/test';

test('introduces Erick as a builder-leader', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle(
    'Erick Agrazal · Engineering leader and product builder',
  );
  await expect(
    page.getByRole('heading', {
      level: 1,
      name: 'I lead engineering teams and build agent-native products.',
    }),
  ).toBeVisible();
});

test('ships canonical metadata and semantic landmarks', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    'https://erickagrazal.com/',
  );
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    /Engineering leader, product builder, and professor in Panama/,
  );
  const jsonLd = page.locator('script[type="application/ld+json"]');
  await expect(jsonLd).toHaveCount(1);
  expect(await jsonLd.textContent()).toContain('"@type":"Person"');
  await expect(page.getByRole('banner')).toBeAttached();
  await expect(page.getByRole('main')).toBeVisible();
  await expect(page.getByRole('contentinfo')).toBeAttached();
});

test('provides keyboard-ready navigation and hero actions', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('link', { name: 'Skip to content' })).toHaveAttribute(
    'href',
    '#main',
  );
  await expect(page.getByRole('navigation', { name: 'Primary' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'View selected work' })).toHaveAttribute(
    'href',
    '#work',
  );
  await expect(page.getByRole('link', { name: 'Start a conversation' })).toHaveAttribute(
    'href',
    '#contact',
  );
  await expect(page.locator('.hero__roles')).toHaveText(
    'Director of Engineering · Product builder · Professor',
  );
});
