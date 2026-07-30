import { expect, test } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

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
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    'content',
    'https://erickagrazal.com/og.png',
  );
  await expect(page.locator('meta[property="og:image:type"]')).toHaveAttribute(
    'content',
    'image/png',
  );
  await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute(
    'content',
    '1200',
  );
  await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute(
    'content',
    '630',
  );
  await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute(
    'content',
    'Erick Agrazal, engineering leader and product builder in Panama',
  );
  await expect(page.locator('meta[name="twitter:image"]')).toHaveAttribute(
    'content',
    'https://erickagrazal.com/og.png',
  );
  await expect(page.locator('meta[name="twitter:image:alt"]')).toHaveAttribute(
    'content',
    'Erick Agrazal, engineering leader and product builder in Panama',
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

test('shows concise experience and the approved archive', async ({ page }) => {
  await page.goto('/');

  const experience = page.getByRole('region', { name: 'Experience and teaching' });
  await expect(experience.getByText('Director of Engineering')).toBeVisible();
  await expect(experience.getByText('Associate Professor')).toBeVisible();

  const archive = page.getByRole('region', { name: 'Earlier work' });
  await expect(archive.locator('details')).toHaveCount(5);
  await expect(archive).not.toContainText('Reparaciones');
  await expect(archive).not.toContainText('Event Tracker and Crawler');
  await expect(archive).not.toContainText('RPC Feed');
});

test('offers direct contact methods', async ({ page }) => {
  await page.goto('/');
  const contact = page.getByRole('region', { name: 'Let’s move something forward.' });
  await expect(contact.getByRole('link', { name: 'erick@agrazal.com' })).toHaveAttribute(
    'href',
    'mailto:erick@agrazal.com',
  );
  await expect(contact.getByRole('link', { name: '+507 6788 8134' })).toHaveAttribute(
    'href',
    'tel:+50767888134',
  );
});

test('keeps archive disclosures native and only links configured source code', async ({ page }) => {
  await page.goto('/');

  const archive = page.getByRole('region', { name: 'Earlier work' });
  const closedSource = archive.getByText('SAP Reporter').locator('..').locator('..');
  await expect(closedSource.getByText('Closed source')).toBeVisible();
  await expect(closedSource.getByRole('link')).toHaveCount(0);
  const controlEds = archive.locator('details').filter({ hasText: 'Control EDS' });
  await expect(controlEds.locator('a', { hasText: 'View source' })).toHaveAttribute(
    'href',
    'https://github.com/ErickAgrazal/control-de-estaciones',
  );

  const firstDisclosure = archive.locator('details').first();
  await expect(firstDisclosure.locator('summary')).toHaveCSS('display', 'list-item');
  await firstDisclosure.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(firstDisclosure).toHaveAttribute('open', '');
});

for (const viewport of [
  { name: 'narrow phone', width: 320, height: 720 },
  { name: 'phone', width: 390, height: 844 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1440, height: 1000 },
]) {
  test(`${viewport.name} has no overflow or serious accessibility violations`, async ({
    page,
  }) => {
    await page.setViewportSize(viewport);
    await page.goto('/');

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(1);

    const results = await new AxeBuilder({ page })
      .disableRules(['color-contrast'])
      .analyze();
    expect(
      results.violations.filter(({ impact }) => impact === 'serious' || impact === 'critical'),
    ).toEqual([]);
  });
}

test('fragment links and informative images are valid', async ({ page }) => {
  await page.goto('/');

  const fragmentHrefs = await page.locator('a[href^="#"]').evaluateAll((links) =>
    links.map((link) => link.getAttribute('href')).filter(Boolean),
  );
  for (const href of fragmentHrefs) {
    expect(await page.locator(href!).count()).toBe(1);
  }

  const badImages = await page.locator('img').evaluateAll((images) =>
    images.filter((image) => {
      const img = image as HTMLImageElement;
      return !img.alt || img.width === 0 || img.height === 0;
    }).length,
  );
  expect(badImages).toBe(0);
});

test('configured external and contact links use safe schemes', async ({ page }) => {
  await page.goto('/');

  const hrefs = await page.locator('a[href]').evaluateAll((links) =>
    links
      .map((link) => link.getAttribute('href'))
      .filter((href): href is string => Boolean(href) && !href!.startsWith('#')),
  );

  expect(hrefs.length).toBeGreaterThan(0);
  for (const href of hrefs) {
    expect(href).toMatch(/^(https:\/\/|mailto:|tel:\+)/);
  }
  expect(hrefs).not.toContain('https://github.com/peqa-ai/cobb-log-analyzer');
  expect(hrefs).not.toContain('https://github.com/peqa-ai/peqa-os');
  expect(hrefs).not.toContain('https://github.com/peqa-ai/agentic-reviewer');
  expect(hrefs).not.toContain('https://github.com/peqa-ai/tunnel-service');
});

test('reduced motion disables smooth scrolling', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  expect(await page.locator('html').evaluate((node) => getComputedStyle(node).scrollBehavior)).toBe(
    'auto',
  );
});

test('site navigation, footer, and standalone attribution links meet the 44px touch-target requirement', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  const controls = page.locator(
    '.site-header__brand, .site-header__nav a, .site-footer a, .supporting__attribution a',
  );
  await expect(controls).toHaveCount(6);

  const heights = await controls.evaluateAll((links) =>
    links.map((link) => link.getBoundingClientRect().height),
  );
  expect(heights).toHaveLength(6);
  expect(heights.filter((height) => height < 44)).toEqual([]);
  for (const height of heights) {
    expect(height).toBeGreaterThanOrEqual(44);
  }
});

test('project honesty copy retains the 16px content-text floor', async ({ page }) => {
  await page.goto('/');

  const fontSize = await page.locator('.project__honesty').evaluate((element) =>
    Number.parseFloat(getComputedStyle(element).fontSize),
  );

  expect(fontSize).toBeGreaterThanOrEqual(16);
});
