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
