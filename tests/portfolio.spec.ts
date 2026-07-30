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

test('renders three evidence-led flagship projects', async ({ page }) => {
  await page.goto('/');
  const work = page.getByRole('region', { name: 'Systems built for real handoffs.' });
  const cobb = work.getByRole('article', { name: 'Cobb Log Analyzer' });

  await expect(work.getByRole('heading', { name: 'FinButler' })).toBeVisible();
  await expect(work.getByRole('heading', { name: 'PEQA.dev' })).toBeVisible();
  await expect(work.getByRole('heading', { name: 'Cobb Log Analyzer' })).toBeVisible();
  await expect(work.getByRole('link', { name: 'Visit FinButler' })).toHaveAttribute(
    'href',
    'https://finbutler.ai',
  );
  await expect(work.getByRole('link', { name: 'Visit PEQA.dev' })).toHaveAttribute(
    'href',
    'https://peqa.dev',
  );
  await expect(work.getByText('Private working product')).toBeVisible();
  await expect(work.getByText(/All power figures are estimates/)).toBeVisible();
  await expect(
    cobb.getByRole('img', {
      name: 'Cobb Log Analyzer charts comparing boost and mass airflow with estimated power and virtual dyno curves.',
    }),
  ).toBeVisible();
  await expect(cobb.getByRole('link')).toHaveCount(0);
});

test('preserves flagship image aspect ratios on narrow screens', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const aspectRatios = await page.locator('.project__visual img').evaluateAll((images) =>
    images.map((image) => {
      const width = Number(image.getAttribute('width'));
      const height = Number(image.getAttribute('height'));
      const bounds = image.getBoundingClientRect();

      return {
        rendered: bounds.width / bounds.height,
        intrinsic: width / height,
      };
    }),
  );

  expect(aspectRatios).toHaveLength(3);
  for (const ratio of aspectRatios) {
    expect(Math.abs(ratio.rendered - ratio.intrinsic)).toBeLessThan(0.02);
  }
});

test('does not overflow at 320 pixels', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto('/');

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );

  expect(overflow).toBeLessThanOrEqual(1);
});

test('credits upstream work and explains the reviewer tunnel flow', async ({ page }) => {
  await page.goto('/');

  const systems = page.getByRole('region', { name: 'Supporting systems' });
  const peqaOs = systems.getByRole('article', { name: 'PEQA OS' });
  const reviewerTunnel = systems.getByRole('article', {
    name: 'Agentic Reviewer + Tunnel Service',
  });

  await expect(peqaOs.getByRole('heading', { name: 'PEQA OS' })).toBeVisible();
  await expect(
    systems.getByText('Production adaptation of the OpenAI Symphony specification.'),
  ).toBeVisible();
  await expect(systems.getByRole('link', { name: 'OpenAI Symphony specification' })).toHaveAttribute(
    'href',
    'https://github.com/openai/symphony',
  );
  const peqaEvidence = peqaOs.locator('ul.supporting__evidence');
  await expect(peqaEvidence).toHaveCount(1);
  await expect(peqaEvidence.locator('li')).toHaveCount(4);
  await expect(
    reviewerTunnel.getByRole('heading', { name: 'Agentic Reviewer + Tunnel Service' }),
  ).toBeVisible();
  const reviewerFlow = reviewerTunnel.locator('ol.supporting__flow');
  await expect(reviewerFlow).toHaveCount(1);
  await expect(reviewerFlow.locator('li')).toHaveCount(4);
  await expect(systems.getByRole('listitem')).toHaveCount(8);
});
