import { expect, test } from '@playwright/test';

declare global {
  interface Window {
    __sectionIndicatorCallback?: IntersectionObserverCallback;
  }
}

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

test('keeps the highest-ratio section active across observer callbacks', async ({ page }) => {
  await page.addInitScript(() => {
    class MockIntersectionObserver {
      constructor(callback: IntersectionObserverCallback) {
        window.__sectionIndicatorCallback = callback;
      }

      observe() {}
      unobserve() {}
      disconnect() {}
      takeRecords() {
        return [];
      }
    }

    Object.defineProperty(window, 'IntersectionObserver', {
      configurable: true,
      writable: true,
      value: MockIntersectionObserver,
    });
  });

  await page.goto('/');

  await page.evaluate(() => {
    const callback = window.__sectionIndicatorCallback;
    const work = document.getElementById('work');

    if (!callback || !work) throw new Error('Section indicator was not initialized');

    callback(
      [{ target: work, isIntersecting: true, intersectionRatio: 0.7 }] as unknown as IntersectionObserverEntry[],
      undefined as unknown as IntersectionObserver,
    );
  });
  await expect(page.locator('[data-section-link="work"]')).toHaveAttribute(
    'aria-current',
    'location',
  );

  await page.evaluate(() => {
    const callback = window.__sectionIndicatorCallback;
    const experience = document.getElementById('experience');

    if (!callback || !experience) throw new Error('Experience section was not found');

    callback(
      [{ target: experience, isIntersecting: true, intersectionRatio: 0.4 }] as unknown as IntersectionObserverEntry[],
      undefined as unknown as IntersectionObserver,
    );
  });
  await expect(page.locator('[data-section-link="work"]')).toHaveAttribute(
    'aria-current',
    'location',
  );

  await page.evaluate(() => {
    const callback = window.__sectionIndicatorCallback;
    const work = document.getElementById('work');

    if (!callback || !work) throw new Error('Work section was not found');

    callback(
      [{ target: work, isIntersecting: false, intersectionRatio: 0 }] as unknown as IntersectionObserverEntry[],
      undefined as unknown as IntersectionObserver,
    );
  });
  await expect(page.locator('[data-section-link="experience"]')).toHaveAttribute(
    'aria-current',
    'location',
  );
});
