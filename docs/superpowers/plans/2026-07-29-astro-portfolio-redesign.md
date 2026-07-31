# Astro Portfolio Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the legacy Bootstrap portfolio with a static Astro site that presents Erick Agrazal as a builder-leader through the Canal Control design, three flagship projects, two supporting systems, concise experience, and a compact earlier-work archive.

**Architecture:** Astro 7 generates one static page from typed local content and custom `.astro` components. The page works without JavaScript; one small `IntersectionObserver` enhancement updates the current-section signal. Local assets use Astro’s image pipeline, Playwright and axe cover browser quality, Vitest covers content validation, and nginx serves only `dist/`.

**Tech Stack:** Node 22.23.1, npm 10.9.8, Astro 7.1.6, TypeScript 6.0.2, Archivo Variable, IBM Plex Mono, Vitest 4.1.10, Playwright 1.62.0, axe-core 4.12.1, ECharts 6.1.0 for deterministic Cobb evidence capture, nginx Alpine

## Global Constraints

- Output is a single static page with no React, Vue, or other client framework.
- Use custom Astro components and typed local data.
- Use the Canal Control palette and structure from the approved design specification.
- The canal metaphor appears only in the header signal, selected-work transition, and flagship project divisions.
- Use concrete copy; do not invent usage, revenue, performance, client, or impact metrics.
- Do not use em dashes, gradient text, glassmorphism, colored side-stripe cards, nested cards, generic card grids, or modal project details.
- FinButler, PEQA.dev, and Cobb Log Analyzer are flagship case studies.
- PEQA OS and Agentic Reviewer plus Tunnel Service are supporting systems.
- PEQA OS visibly credits the OpenAI Symphony specification.
- Cobb power values are visibly labeled as estimates.
- Reparaciones, Event Tracker and Crawler, and RPC Feed do not appear.
- Private repositories do not render inaccessible GitHub links.
- All content works at 320 CSS pixels without horizontal scrolling.
- Meet WCAG 2.2 AA contrast, keyboard, focus, reduced-motion, and semantic requirements.
- Preserve the current nginx deployment model and serve only `dist/`.

---

### Task 1: Bootstrap Astro and establish the first red-green browser test

**Files:**
- Create: `package.json`
- Create: `package-lock.json`
- Create: `astro.config.mjs`
- Create: `tsconfig.json`
- Create: `playwright.config.ts`
- Create: `src/env.d.ts`
- Create: `src/pages/index.astro`
- Create: `tests/portfolio.spec.ts`
- Modify: `.gitignore`

**Interfaces:**
- Produces: `npm run dev`, `npm run check`, `npm run build`, `npm run test:unit`, and `npm run test:e2e`
- Produces: a healthy Astro page at `/`
- Consumes: Node `>=22.12.0`

- [ ] **Step 1: Add the exact package and tool configuration**

Create `package.json`:

```json
{
  "name": "erick-agrazal-portfolio",
  "version": "2.0.0",
  "private": true,
  "type": "module",
  "engines": {
    "node": ">=22.12.0",
    "npm": ">=9.6.5"
  },
  "scripts": {
    "dev": "astro dev",
    "check": "astro check",
    "build": "astro check && astro build",
    "preview": "astro preview",
    "test:unit": "vitest run",
    "test:e2e": "playwright test",
    "capture:cobb": "node scripts/capture-cobb-preview.mjs"
  },
  "dependencies": {
    "@fontsource-variable/archivo": "5.3.0",
    "@fontsource/ibm-plex-mono": "5.3.0",
    "astro": "7.1.6"
  },
  "devDependencies": {
    "@astrojs/check": "0.9.10",
    "@axe-core/playwright": "4.12.1",
    "@playwright/test": "1.62.0",
    "echarts": "6.1.0",
    "typescript": "6.0.2",
    "vitest": "4.1.10"
  }
}
```

Create `astro.config.mjs`:

```js
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://erickagrazal.com',
  output: 'static',
  build: {
    assets: '_assets',
  },
});
```

Create `tsconfig.json`:

```json
{
  "extends": "astro/tsconfigs/strict",
  "compilerOptions": {
    "noUncheckedIndexedAccess": true,
    "verbatimModuleSyntax": true
  }
}
```

Create `src/env.d.ts`:

```ts
/// <reference types="astro/client" />
```

Create `playwright.config.ts`:

```ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'http://127.0.0.1:4321',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
  ],
  webServer: {
    command: 'npm run dev -- --host 127.0.0.1',
    url: 'http://127.0.0.1:4321',
    reuseExistingServer: false,
  },
});
```

Append these entries to `.gitignore`:

```gitignore
node_modules/
dist/
.astro/
playwright-report/
test-results/
.tmp/
```

- [ ] **Step 2: Install locked dependencies and Chromium**

Run:

```bash
npm install
npx playwright install chromium
```

Expected: `package-lock.json` is created; both commands exit 0.

- [ ] **Step 3: Write the failing browser smoke test**

Create `tests/portfolio.spec.ts`:

```ts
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
```

- [ ] **Step 4: Run the test and verify the red state**

Run:

```bash
npm run test:e2e -- --grep "introduces Erick"
```

Expected: FAIL because `src/pages/index.astro` and the requested title do not exist.

- [ ] **Step 5: Add the minimal Astro page**

Create `src/pages/index.astro`:

```astro
---
const title = 'Erick Agrazal · Engineering leader and product builder';
---

<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width" />
    <title>{title}</title>
  </head>
  <body>
    <main>
      <h1>I lead engineering teams and build agent-native products.</h1>
    </main>
  </body>
</html>
```

- [ ] **Step 6: Verify the scaffold**

Run:

```bash
npm run check
npm run build
npm run test:e2e -- --grep "introduces Erick"
```

Expected: all three commands exit 0 and `dist/index.html` exists.

- [ ] **Step 7: Commit the scaffold**

```bash
git add .gitignore package.json package-lock.json astro.config.mjs tsconfig.json playwright.config.ts src/env.d.ts src/pages/index.astro tests/portfolio.spec.ts
git commit -m "build: scaffold Astro portfolio"
```

---

### Task 2: Add the typed portfolio content model and build-time validation

**Files:**
- Create: `src/data/portfolio.ts`
- Create: `tests/unit/portfolio-data.test.ts`

**Interfaces:**
- Produces: `portfolioData: PortfolioData`
- Produces: `validatePortfolioData(data: PortfolioData): true`
- Produces: `SiteProfile` and `ContactDetails`
- Produces: `ProjectCaseStudy.publicUrl?: string`
- Produces: `SupportingSystem.upstreamReferenceUrl?: string`

- [ ] **Step 1: Write validation tests first**

Create `tests/unit/portfolio-data.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import {
  portfolioData,
  validatePortfolioData,
  type PortfolioData,
} from '../../src/data/portfolio';

const copy = (): PortfolioData => structuredClone(portfolioData);

describe('portfolio content validation', () => {
  it('accepts the shipped portfolio data', () => {
    expect(validatePortfolioData(copy())).toBe(true);
  });

  it('rejects duplicate project ids', () => {
    const data = copy();
    data.flagships[1]!.id = data.flagships[0]!.id;
    expect(() => validatePortfolioData(data)).toThrow('duplicate project id');
  });

  it('rejects an empty flagship evidence list', () => {
    const data = copy();
    data.flagships[0]!.evidence = [];
    expect(() => validatePortfolioData(data)).toThrow('evidence');
  });

  it('rejects a non-HTTPS public project URL', () => {
    const data = copy();
    data.flagships[0]!.publicUrl = 'http://finbutler.ai';
    expect(() => validatePortfolioData(data)).toThrow('HTTPS');
  });

  it('rejects a non-HTTPS archive source URL', () => {
    const data = copy();
    data.archive[2]!.sourceUrl = 'http://github.com/ErickAgrazal/control-de-estaciones';
    expect(() => validatePortfolioData(data)).toThrow('HTTPS');
  });

  it('requires visible attribution for upstream-derived systems', () => {
    const data = copy();
    data.supportingSystems[0]!.attribution = '';
    expect(() => validatePortfolioData(data)).toThrow('attribution');
  });

  it('does not contain removed archive projects', () => {
    const names = portfolioData.archive.map((project) => project.name);
    expect(names).not.toContain('Reparaciones');
    expect(names).not.toContain('Event Tracker and Crawler');
    expect(names).not.toContain('RPC Feed');
  });
});
```

- [ ] **Step 2: Run the tests and verify the red state**

Run:

```bash
npm run test:unit
```

Expected: FAIL because `src/data/portfolio.ts` does not exist.

- [ ] **Step 3: Implement the types, validator, and complete approved content**

Create `src/data/portfolio.ts` with these interfaces and validator:

```ts
export interface SiteProfile {
  name: string;
  headline: string;
  introduction: string;
  roles: string;
  location: string;
}

export interface ProjectCaseStudy {
  id: string;
  label: string;
  name: string;
  status: string;
  summary: string;
  problem: string;
  system: string;
  evidence: string[];
  contribution: string;
  visualId: 'finbutler' | 'peqa' | 'cobb';
  imageAlt: string;
  publicUrl?: string;
}

export interface SupportingSystem {
  id: string;
  label: string;
  name: string;
  status: string;
  description: string;
  contribution: string;
  evidence?: string[];
  flow?: string[];
  attribution?: string;
  upstreamReferenceUrl?: string;
}

export interface ExperienceEntry {
  period: string;
  role: string;
  organization: string;
  summary: string;
}

export interface ArchiveProject {
  id: string;
  name: string;
  summary: string;
  technologies: string[];
  sourceLabel: string;
  sourceUrl?: string;
}

export interface ContactDetails {
  email: string;
  phoneDisplay: string;
  phoneHref: string;
  linkedin: string;
  github: string;
}

export interface PortfolioData {
  profile: SiteProfile;
  flagships: ProjectCaseStudy[];
  supportingSystems: SupportingSystem[];
  experiences: ExperienceEntry[];
  archive: ArchiveProject[];
  contact: ContactDetails;
}

const required = (value: string, label: string) => {
  if (!value.trim()) throw new Error(`${label} is required`);
};

const validateHttps = (value: string, label: string) => {
  const url = new URL(value);
  if (url.protocol !== 'https:') throw new Error(`${label} must use HTTPS`);
};

export function validatePortfolioData(data: PortfolioData): true {
  required(data.profile.name, 'profile name');
  required(data.profile.headline, 'profile headline');
  required(data.profile.introduction, 'profile introduction');
  required(data.profile.roles, 'profile roles');
  required(data.profile.location, 'profile location');

  const ids = new Set<string>();
  const projects = [...data.flagships, ...data.supportingSystems, ...data.archive];

  for (const project of projects) {
    required(project.id, 'project id');
    required(project.name, `${project.id} name`);
    if (ids.has(project.id)) throw new Error(`duplicate project id: ${project.id}`);
    ids.add(project.id);
  }

  for (const project of data.flagships) {
    required(project.label, `${project.id} label`);
    required(project.status, `${project.id} status`);
    required(project.summary, `${project.id} summary`);
    required(project.problem, `${project.id} problem`);
    required(project.system, `${project.id} system`);
    required(project.contribution, `${project.id} contribution`);
    required(project.imageAlt, `${project.id} image alt`);
    if (project.evidence.length === 0) {
      throw new Error(`${project.id} evidence must not be empty`);
    }
    if (project.publicUrl) validateHttps(project.publicUrl, `${project.id} publicUrl`);
  }

  for (const system of data.supportingSystems) {
    required(system.label, `${system.id} label`);
    required(system.status, `${system.id} status`);
    required(system.description, `${system.id} description`);
    required(system.contribution, `${system.id} contribution`);
    if (!system.evidence?.length && !system.flow?.length) {
      throw new Error(`${system.id} requires evidence or flow`);
    }
    if (system.upstreamReferenceUrl) {
      validateHttps(system.upstreamReferenceUrl, `${system.id} upstreamReferenceUrl`);
      required(system.attribution ?? '', `${system.id} attribution`);
    }
  }

  for (const project of data.archive) {
    required(project.summary, `${project.id} summary`);
    required(project.sourceLabel, `${project.id} source label`);
    if (project.technologies.length === 0) {
      throw new Error(`${project.id} technologies must not be empty`);
    }
    if (project.sourceUrl) validateHttps(project.sourceUrl, `${project.id} sourceUrl`);
  }

  required(data.contact.email, 'contact email');
  required(data.contact.phoneDisplay, 'contact phone display');
  if (!data.contact.phoneHref.startsWith('tel:+')) {
    throw new Error('contact phoneHref must use tel:+');
  }
  validateHttps(data.contact.linkedin, 'contact linkedin');
  validateHttps(data.contact.github, 'contact github');

  return true;
}
```

Append the complete data:

```ts
export const portfolioData: PortfolioData = {
  profile: {
    name: 'Erick Agrazal',
    headline: 'I lead engineering teams and build agent-native products.',
    introduction:
      'Based in Panama, I turn complex product and delivery problems into systems that teams can operate, trust, and improve.',
    roles: 'Director of Engineering · Product builder · Professor',
    location: 'Panama · UTC−5',
  },
  flagships: [
    {
      id: 'finbutler',
      label: 'Personal product',
      name: 'FinButler',
      status: 'Active beta',
      publicUrl: 'https://finbutler.ai',
      summary:
        'A finance workspace where people, accountants, and AI agents work from the same numbers, permissions, and audit trail.',
      problem:
        'Financial work is fragmented across dashboards, files, assistants, and handoffs.',
      system:
        'Shared workspaces, scoped roles, finance workflows, embedded agents, and a hosted MCP server.',
      evidence: [
        'Active beta product',
        'Web, mobile, backend, OCR, and infrastructure surfaces',
        'Hosted streamable HTTP MCP integration',
        'Permission and audit controls shared by people and agents',
      ],
      contribution: 'Product direction · Architecture · Engineering · Operations',
      visualId: 'finbutler',
      imageAlt:
        'FinButler bowtie identity and agent-native finance workspace positioning.',
    },
    {
      id: 'peqa',
      label: 'Independent project',
      name: 'PEQA.dev',
      status: 'Live',
      publicUrl: 'https://peqa.dev',
      summary:
        'A boutique engineering studio for founders and teams that need working products, automation, and infrastructure.',
      problem:
        'Teams often need implementation and operational clarity rather than strategy-only deliverables.',
      system:
        'A focused studio identity spanning AI systems, fintech, automation, infrastructure, and product engineering.',
      evidence: [
        'Live public site',
        'Custom identity and responsive landing experience',
        'Clear capability and contact surface',
      ],
      contribution: 'Positioning · Identity · Frontend engineering',
      visualId: 'peqa',
      imageAlt: 'PEQA.dev wordmark on its dark studio identity.',
    },
    {
      id: 'cobb',
      label: 'Personal product',
      name: 'Cobb Log Analyzer',
      status: 'Private working product',
      summary:
        'A full-stack workspace for uploading Cobb AccessPort CSV datalogs, correlating channels, flagging knock, and estimating wheel horsepower.',
      problem:
        'Raw vehicle datalogs make it difficult to compare channels, identify risky events, and understand a clean pull without specialized analysis.',
      system:
        'Authenticated vehicle and log management, CSV ingestion, correlated charts, knock flags, airflow-based estimates, virtual dyno curves, and deployment-ready services.',
      evidence: [
        'TanStack Start frontend and FastAPI backend',
        'PostgreSQL persistence and Clerk authentication',
        'OpenAPI-generated TypeScript client',
        'Docker Compose and Dokploy deployment surface',
        'Backend, frontend, service-level authentication, and browser test coverage',
      ],
      contribution: 'Product design · Full-stack engineering · Data analysis · Deployment',
      visualId: 'cobb',
      imageAlt:
        'Cobb Log Analyzer charts correlating vehicle channels with estimated power and knock indicators.',
    },
  ],
  supportingSystems: [
    {
      id: 'peqa-os',
      label: 'Agent delivery system',
      name: 'PEQA OS',
      status: 'Private active system',
      description:
        'An agentic delivery system that turns Linear work into isolated implementation runs, collects proof of work, and lands accepted changes through CI-gated automation.',
      evidence: [
        'Linear work intake',
        'Isolated autonomous coding runs',
        'CI, review, complexity, and walkthrough evidence',
        'CI-gated merge handling with explicit no-check safeguards',
      ],
      contribution: 'Adaptation · Delivery architecture · Release safety · Operations',
      attribution: 'Production adaptation of the OpenAI Symphony specification.',
      upstreamReferenceUrl: 'https://github.com/openai/symphony',
    },
    {
      id: 'agentic-reviewer-tunnel',
      label: 'Agent infrastructure',
      name: 'Agentic Reviewer + Tunnel Service',
      status: 'Private working services',
      description:
        'A GitHub review service and self-hosted tunnel that connect pull-request events to multi-dimensional AI analysis and return actionable reviews through stable HTTPS endpoints.',
      flow: [
        'GitHub sends a pull-request webhook.',
        'Agentic Reviewer queues and analyzes the diff for security, quality, performance, maintainability, and architecture.',
        'The service posts line comments and a formal review summary.',
        'Tunnel Service exposes trusted local or private services through authenticated WebSocket tunnels, stable subdomains, wildcard HTTPS, and automatic reconnects.',
      ],
      contribution: 'Service architecture · GitHub integration · Networking · Deployment',
    },
  ],
  experiences: [
    {
      period: '2020–Present',
      role: 'Director of Engineering',
      organization: 'Intechideas International',
      summary:
        'Leading teams, delivery systems, secure infrastructure, and practical AI-native engineering.',
    },
    {
      period: '2016–Present',
      role: 'Associate Professor',
      organization: 'Universidad Tecnológica de Panamá',
      summary:
        'Teaching software development through practical systems, experimentation, and real constraints.',
    },
    {
      period: '2013–2020',
      role: 'Developer → Lead → Founder',
      organization: 'Selected product and engineering roles',
      summary:
        'Backend platforms, product engineering, decentralized applications, and technical leadership.',
    },
  ],
  archive: [
    {
      id: 'sap-reporter',
      name: 'SAP Reporter',
      summary:
        'Organized SAP repository data into operational reports, visual analysis, and online payment workflows.',
      technologies: ['Django', 'PostgreSQL', 'JavaScript', 'Payments'],
      sourceLabel: 'Closed source',
    },
    {
      id: 'medical-provider',
      name: 'Medical Provider',
      summary:
        'Managed insurance claim information used to review and reimburse medical providers.',
      technologies: ['Django', 'PostgreSQL', 'JavaScript'],
      sourceLabel: 'Closed source',
    },
    {
      id: 'control-eds',
      name: 'Control EDS',
      summary:
        'Centralized service-station contact and operational information.',
      technologies: ['Django', 'REST', 'PostgreSQL', 'JavaScript'],
      sourceLabel: 'View source',
      sourceUrl: 'https://github.com/ErickAgrazal/control-de-estaciones',
    },
    {
      id: 'portfolio',
      name: 'Personal Portfolio',
      summary:
        'The evolving personal site used to present engineering work, leadership, and teaching.',
      technologies: ['Astro', 'TypeScript', 'CSS'],
      sourceLabel: 'View source',
      sourceUrl: 'https://github.com/ErickAgrazal/portfolio',
    },
    {
      id: 'askme',
      name: 'AskMe',
      summary:
        'Let presentation audiences submit and vote on questions so speakers can address the most useful ones first.',
      technologies: ['Meteor', 'MongoDB', 'JavaScript'],
      sourceLabel: 'View source',
      sourceUrl: 'https://github.com/ErickAgrazal/askme',
    },
  ],
  contact: {
    email: 'erick@agrazal.com',
    phoneDisplay: '+507 6788 8134',
    phoneHref: 'tel:+50767888134',
    linkedin: 'https://www.linkedin.com/in/erickagrazal/',
    github: 'https://github.com/ErickAgrazal/',
  },
};

validatePortfolioData(portfolioData);
```

- [ ] **Step 4: Run the unit tests and type check**

Run:

```bash
npm run test:unit
npm run check
```

Expected: all seven unit tests pass and Astro reports no TypeScript errors.

- [ ] **Step 5: Commit the data model**

```bash
git add src/data/portfolio.ts tests/unit/portfolio-data.test.ts
git commit -m "feat: add typed portfolio content"
```

---

### Task 3: Build the document shell, metadata, fonts, tokens, and asset pipeline

**Files:**
- Create: `src/layouts/BaseLayout.astro`
- Create: `src/styles/global.css`
- Create: `src/assets/images/erick/portrait.jpg`
- Create: `src/assets/images/projects/finbutler/overview.png`
- Create: `src/assets/images/projects/peqa/identity.png`
- Modify: `src/pages/index.astro`
- Modify: `tests/portfolio.spec.ts`

**Interfaces:**
- Produces: `BaseLayout` props `title`, `description`, and optional `socialImage`
- Produces: global Canal Control design tokens
- Consumes: canonical site URL from `Astro.site`

- [ ] **Step 1: Extend the browser test for metadata and landmarks**

Append to `tests/portfolio.spec.ts`:

```ts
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
  await expect(page.locator('script[type="application/ld+json"]')).toContainText(
    '"@type":"Person"',
  );
  await expect(page.getByRole('banner')).toBeVisible();
  await expect(page.getByRole('main')).toBeVisible();
  await expect(page.getByRole('contentinfo')).toBeVisible();
});
```

- [ ] **Step 2: Run the metadata test and verify the red state**

Run:

```bash
npm run test:e2e -- --grep "canonical metadata"
```

Expected: FAIL because the canonical link, JSON-LD, header, and footer do not exist.

- [ ] **Step 3: Copy the approved source assets**

Run:

```bash
mkdir -p src/assets/images/erick src/assets/images/projects/finbutler src/assets/images/projects/peqa
cp static/images/profile-image-erick.jpg src/assets/images/erick/portrait.jpg
cp ../finbutler-ai/finbutler-ai-landing/public/og.png src/assets/images/projects/finbutler/overview.png
cp ../website/public/peqa.png src/assets/images/projects/peqa/identity.png
```

Expected: all three destination files exist and `file` identifies two PNG files and one JPEG file.

- [ ] **Step 4: Implement `BaseLayout.astro`**

Create `src/layouts/BaseLayout.astro`:

```astro
---
import '@fontsource-variable/archivo';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import '../styles/global.css';

interface Props {
  title: string;
  description: string;
  socialImage?: string;
}

const { title, description, socialImage } = Astro.props;
const canonical = new URL(Astro.url.pathname, Astro.site);
const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Erick Agrazal',
  url: canonical.origin,
  jobTitle: 'Engineering leader and product builder',
  address: {
    '@type': 'PostalAddress',
    addressCountry: 'PA',
  },
  sameAs: [
    'https://www.linkedin.com/in/erickagrazal/',
    'https://github.com/ErickAgrazal/',
  ],
};
---

<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="theme-color" content="#dfe9e3" />
    <meta name="description" content={description} />
    <link rel="canonical" href={canonical} />
    <title>{title}</title>
    <meta property="og:type" content="website" />
    <meta property="og:title" content={title} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={canonical} />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={title} />
    <meta name="twitter:description" content={description} />
    {socialImage && <meta property="og:image" content={new URL(socialImage, canonical)} />}
    {socialImage && <meta name="twitter:image" content={new URL(socialImage, canonical)} />}
    <script type="application/ld+json" set:html={JSON.stringify(person)} />
  </head>
  <body>
    <slot />
  </body>
</html>
```

- [ ] **Step 5: Add the global foundation**

Create `src/styles/global.css` with the exact foundation:

```css
:root {
  --color-mist: oklch(0.92 0.018 160);
  --color-mist-strong: oklch(0.86 0.028 160);
  --color-deep: oklch(0.27 0.04 175);
  --color-ink: oklch(0.29 0.043 175);
  --color-signal: oklch(0.65 0.185 35);
  --color-gate: oklch(0.82 0.115 115);
  --color-paper: oklch(0.96 0.012 95);
  --color-muted: oklch(0.48 0.025 170);
  --line: color-mix(in oklch, var(--color-ink) 24%, transparent);
  --reverse-line: color-mix(in oklch, var(--color-paper) 20%, transparent);
  --font-display: "Archivo Variable", system-ui, sans-serif;
  --font-mono: "IBM Plex Mono", ui-monospace, monospace;
  --page-gutter: clamp(1.25rem, 4vw, 3.5rem);
  --content-width: 88rem;
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
}

*,
*::before,
*::after {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  background: var(--color-mist);
}

body {
  margin: 0;
  color: var(--color-ink);
  background: var(--color-mist);
  font-family: var(--font-display);
  line-height: 1.5;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
}

img {
  display: block;
  max-width: 100%;
}

a {
  color: inherit;
}

button,
a {
  -webkit-tap-highlight-color: transparent;
}

:focus-visible {
  outline: 0.2rem solid var(--color-signal);
  outline-offset: 0.25rem;
}

::selection {
  color: var(--color-paper);
  background: var(--color-deep);
}

.shell {
  width: min(100% - (2 * var(--page-gutter)), var(--content-width));
  margin-inline: auto;
}

.eyebrow {
  margin: 0;
  color: var(--color-signal);
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.13em;
  text-transform: uppercase;
}

.skip-link {
  position: fixed;
  z-index: 100;
  top: 0.75rem;
  left: 0.75rem;
  padding: 0.75rem 1rem;
  color: var(--color-paper);
  background: var(--color-deep);
  transform: translateY(-180%);
  transition: transform 180ms var(--ease-out);
}

.skip-link:focus {
  transform: translateY(0);
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
  }
}
```

- [ ] **Step 6: Wrap the page in the layout and add temporary landmarks**

Replace `src/pages/index.astro` with:

```astro
---
import BaseLayout from '../layouts/BaseLayout.astro';

const title = 'Erick Agrazal · Engineering leader and product builder';
const description =
  'Engineering leader, product builder, and professor in Panama. Building agent-native products, reliable platforms, and teams that move with rigor.';
---

<BaseLayout {title} {description}>
  <a class="skip-link" href="#main">Skip to content</a>
  <header aria-label="Primary"></header>
  <main id="main">
    <h1>I lead engineering teams and build agent-native products.</h1>
  </main>
  <footer></footer>
</BaseLayout>
```

- [ ] **Step 7: Verify metadata and commit**

Run:

```bash
npm run check
npm run build
npm run test:e2e -- --grep "canonical metadata"
```

Expected: all commands pass.

```bash
git add src/layouts/BaseLayout.astro src/styles/global.css src/assets src/pages/index.astro tests/portfolio.spec.ts
git commit -m "feat: add portfolio shell and design tokens"
```

---

### Task 4: Implement the header, hero, and active section signal

**Files:**
- Create: `src/components/SiteHeader.astro`
- Create: `src/components/Hero.astro`
- Create: `src/scripts/section-indicator.ts`
- Modify: `src/pages/index.astro`
- Modify: `src/styles/global.css`
- Modify: `tests/portfolio.spec.ts`

**Interfaces:**
- `SiteHeader` consumes no props and observes `#work`, `#experience`, `#contact`
- `Hero` consumes `profile: PortfolioData['profile']`
- `section-indicator.ts` updates `aria-current="location"` without blocking navigation

- [ ] **Step 1: Add failing hero and navigation tests**

Append:

```ts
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
  await expect(page.getByText('Director of Engineering · Product builder · Professor')).toBeVisible();
});
```

Run:

```bash
npm run test:e2e -- --grep "keyboard-ready navigation"
```

Expected: FAIL because the components do not exist.

- [ ] **Step 2: Implement `SiteHeader.astro`**

```astro
<header class="site-header" data-site-header>
  <div class="site-header__inner shell">
    <a class="site-header__brand" href="#top" aria-label="Erick Agrazal, back to top">
      Erick Agrazal
    </a>
    <span class="site-header__signal" aria-hidden="true"></span>
    <nav class="site-header__nav" aria-label="Primary">
      <a href="#work" data-section-link="work">Work</a>
      <a href="#experience" data-section-link="experience">Experience</a>
      <a href="#contact" data-section-link="contact">Contact</a>
    </nav>
  </div>
</header>

<script>
  import '../scripts/section-indicator';
</script>
```

- [ ] **Step 3: Implement `section-indicator.ts`**

```ts
const links = Array.from(
  document.querySelectorAll<HTMLAnchorElement>('[data-section-link]'),
);

if ('IntersectionObserver' in window && links.length > 0) {
  const byId = new Map(links.map((link) => [link.dataset.sectionLink, link]));
  const observer = new IntersectionObserver(
    (entries) => {
      const active = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!active) return;
      links.forEach((link) => link.removeAttribute('aria-current'));
      byId.get(active.target.id)?.setAttribute('aria-current', 'location');
    },
    { rootMargin: '-25% 0px -60% 0px', threshold: [0.05, 0.25, 0.5] },
  );

  ['work', 'experience', 'contact']
    .map((id) => document.getElementById(id))
    .filter((section): section is HTMLElement => section !== null)
    .forEach((section) => observer.observe(section));
}
```

- [ ] **Step 4: Implement `Hero.astro`**

```astro
---
import { Image } from 'astro:assets';
import portrait from '../assets/images/erick/portrait.jpg';
import type { PortfolioData } from '../data/portfolio';

interface Props {
  profile: PortfolioData['profile'];
}

const { profile } = Astro.props;
---

<section class="hero" id="top" aria-labelledby="hero-title">
  <div class="hero__grid shell">
    <div class="hero__copy">
      <p class="eyebrow">{profile.location} · Builder-leader</p>
      <h1 id="hero-title">{profile.headline}</h1>
      <p class="hero__introduction">{profile.introduction}</p>
      <p class="hero__roles">{profile.roles}</p>
      <div class="hero__actions">
        <a class="button button--primary" href="#work">View selected work</a>
        <a class="button" href="#contact">Start a conversation</a>
      </div>
    </div>
    <figure class="hero__portrait">
      <Image
        src={portrait}
        alt="Portrait of Erick Agrazal"
        widths={[320, 480, 640]}
        sizes="(max-width: 55rem) 75vw, 30vw"
        loading="eager"
      />
      <figcaption>{profile.roles}</figcaption>
    </figure>
  </div>
</section>
```

- [ ] **Step 5: Add component CSS and page composition**

Append component styles to `global.css`. Use:

```css
.site-header {
  position: sticky;
  z-index: 20;
  top: 0;
  color: var(--color-ink);
  background: color-mix(in oklch, var(--color-mist) 94%, transparent);
  border-bottom: 1px solid var(--line);
  backdrop-filter: blur(0.75rem);
}

.site-header__inner {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  min-height: 3.75rem;
  align-items: center;
  gap: 1.5rem;
}

.site-header__brand,
.site-header__nav {
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.site-header__brand,
.site-header__nav a {
  text-decoration: none;
}

.site-header__signal {
  width: 2.5rem;
  height: 0.42rem;
  background: var(--color-signal);
}

.site-header__nav {
  display: flex;
  justify-self: end;
  gap: clamp(0.9rem, 2vw, 1.5rem);
}

.site-header__nav a[aria-current="location"] {
  text-decoration: underline;
  text-decoration-color: var(--color-signal);
  text-decoration-thickness: 0.16rem;
  text-underline-offset: 0.4rem;
}

.hero {
  padding-block: clamp(4.5rem, 10vw, 8rem) 3rem;
}

.hero__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.45fr) minmax(16rem, 0.55fr);
  gap: clamp(2.5rem, 7vw, 7rem);
  align-items: end;
}

.hero h1 {
  max-width: 10ch;
  margin: 1.4rem 0;
  font-size: clamp(3.8rem, 9vw, 8.5rem);
  font-weight: 820;
  line-height: 0.84;
  letter-spacing: -0.07em;
  text-wrap: balance;
}

.hero__introduction {
  max-width: 42rem;
  margin: 0;
  font-size: clamp(1.15rem, 2vw, 1.55rem);
  line-height: 1.42;
  letter-spacing: -0.025em;
}

.hero__roles {
  margin-block: 1.5rem 0;
  font-family: var(--font-mono);
  font-size: 0.76rem;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 2rem;
}

.button {
  display: inline-flex;
  min-height: 2.75rem;
  align-items: center;
  justify-content: center;
  padding-inline: 1rem;
  color: var(--color-ink);
  border: 1px solid currentColor;
  font-family: var(--font-mono);
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.06em;
  text-decoration: none;
  text-transform: uppercase;
}

.button--primary {
  color: var(--color-paper);
  background: var(--color-deep);
}

.hero__portrait {
  position: relative;
  margin: 0;
  padding: 0 0 2rem 1.5rem;
}

.hero__portrait picture,
.hero__portrait img {
  overflow: hidden;
  width: 100%;
  aspect-ratio: 0.76;
  object-fit: cover;
  border-radius: 50% 50% 0.5rem 0.5rem;
}

.hero__portrait figcaption {
  position: absolute;
  bottom: 0;
  left: 0;
  max-width: 16rem;
  padding: 0.85rem 1rem;
  color: var(--color-paper);
  background: var(--color-signal);
  font-family: var(--font-mono);
  font-size: 0.7rem;
}

@media (max-width: 55.99rem) {
  .site-header__inner {
    grid-template-columns: 1fr auto;
    grid-template-rows: auto auto;
    padding-block: 0.75rem;
  }

  .site-header__signal {
    justify-self: end;
  }

  .site-header__nav {
    grid-column: 1 / -1;
    justify-self: start;
  }

  .hero__grid {
    grid-template-columns: 1fr;
  }

  .hero__portrait {
    width: min(100%, 25rem);
  }
}
```

Update `index.astro` to import `SiteHeader`, `Hero`, and `portfolioData`, render them before temporary `<section id="work">`, `<section id="experience">`, and `<section id="contact">` elements.

- [ ] **Step 6: Verify and commit**

Run:

```bash
npm run check
npm run build
npm run test:e2e -- --grep "keyboard-ready navigation"
```

Expected: PASS.

```bash
git add src/components/SiteHeader.astro src/components/Hero.astro src/scripts/section-indicator.ts src/pages/index.astro src/styles/global.css tests/portfolio.spec.ts
git commit -m "feat: add builder-leader hero"
```

---

### Task 5: Add the three flagship case studies and deterministic Cobb evidence capture

**Files:**
- Create: `scripts/capture-cobb-preview.mjs`
- Create: `src/assets/images/projects/cobb-log-analyzer/analyze.png`
- Create: `src/components/ProjectCaseStudy.astro`
- Modify: `src/pages/index.astro`
- Modify: `src/styles/global.css`
- Modify: `tests/portfolio.spec.ts`

**Interfaces:**
- `ProjectCaseStudy` consumes `project: ProjectCaseStudy`, `image: ImageMetadata`, `index: number`
- `scripts/capture-cobb-preview.mjs` writes exactly `src/assets/images/projects/cobb-log-analyzer/analyze.png`

- [ ] **Step 1: Add failing flagship tests**

Append:

```ts
test('renders three evidence-led flagship projects', async ({ page }) => {
  await page.goto('/');
  const work = page.getByRole('region', { name: 'Selected work' });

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
});
```

Run and expect failure:

```bash
npm run test:e2e -- --grep "three evidence-led"
```

- [ ] **Step 2: Create the deterministic Cobb capture script**

Create `scripts/capture-cobb-preview.mjs`. It must:

1. Read `node_modules/echarts/dist/echarts.min.js`.
2. Launch Playwright Chromium at a `1280x760` viewport.
3. Render a mist-colored evidence panel with:
   - `sample_pull.csv`
   - RPM `[3000,3100,3300,3600,4000,4400,4800,5200,5600,6000,6200]`
   - Boost `[2.1,5.2,12.5,17.8,19.5,20.1,20.4,20.3,20.1,19.8,8]`
   - MAF `[80,120,180,240,290,320,335,330,320,300,150]`
   - Estimated airflow power `268 whp`
   - Peak boost `20.4 psi`
   - A virtual dyno series with RPM `[3000,3600,4000,4400,4800,5200,5600,6000]`, HP `[86,142,191,228,254,268,261,244]`, torque `[151,207,251,272,278,271,245,214]`
4. Include visible labels `Representative sample` and `estimate`.
5. Initialize one correlated-channel ECharts line chart and one HP/torque ECharts line chart.
6. Screenshot the panel to `src/assets/images/projects/cobb-log-analyzer/analyze.png`.
7. Close Chromium in a `finally` block.

Use `page.addScriptTag({ content: echartsSource })`, `page.evaluate()` for chart initialization, `page.waitForFunction()` until both chart canvases exist, and `page.locator('[data-cobb-capture]').screenshot({ path })`.

- [ ] **Step 3: Generate and inspect the Cobb asset**

Run:

```bash
npm run capture:cobb
file src/assets/images/projects/cobb-log-analyzer/analyze.png
```

Expected: exit 0; PNG dimensions are approximately 1280 by 760. Inspect the image and verify that `estimate` and `Representative sample` are legible and no chart is clipped.

- [ ] **Step 4: Implement `ProjectCaseStudy.astro`**

```astro
---
import { Image, type ImageMetadata } from 'astro:assets';
import type { ProjectCaseStudy as Project } from '../data/portfolio';

interface Props {
  project: Project;
  image: ImageMetadata;
  index: number;
}

const { project, image, index } = Astro.props;
const number = String(index + 1).padStart(2, '0');
---

<article class:list={['project', `project--${project.visualId}`]} aria-labelledby={`${project.id}-title`}>
  <div class="project__number" aria-hidden="true">{number}</div>
  <div class="project__copy">
    <p class="eyebrow">{project.label} · {project.status}</p>
    <h3 id={`${project.id}-title`}>{project.name}</h3>
    <p class="project__summary">{project.summary}</p>
    <dl class="project__definition">
      <div><dt>Problem</dt><dd>{project.problem}</dd></div>
      <div><dt>System</dt><dd>{project.system}</dd></div>
    </dl>
    <ul class="project__evidence" aria-label={`${project.name} evidence`}>
      {project.evidence.map((item) => <li>{item}</li>)}
    </ul>
    <p class="project__contribution">{project.contribution}</p>
    {project.id === 'cobb' && (
      <p class="project__honesty">All power figures are estimates, not dyno-certified measurements.</p>
    )}
    {project.publicUrl && (
      <a class="project__link" href={project.publicUrl} target="_blank" rel="noreferrer">
        Visit {project.name}
      </a>
    )}
  </div>
  <figure class="project__visual">
    <Image
      src={image}
      alt={project.imageAlt}
      widths={[640, 960, 1280]}
      sizes="(max-width: 55rem) 100vw, 52vw"
    />
  </figure>
</article>
```

- [ ] **Step 5: Compose the selected-work section with actual assets**

In `src/pages/index.astro`, import:

```ts
import finbutlerImage from '../assets/images/projects/finbutler/overview.png';
import peqaImage from '../assets/images/projects/peqa/identity.png';
import cobbImage from '../assets/images/projects/cobb-log-analyzer/analyze.png';

const projectImages = {
  finbutler: finbutlerImage,
  peqa: peqaImage,
  cobb: cobbImage,
};
```

Render:

```astro
<section class="work" id="work" aria-labelledby="work-title">
  <header class="work__header shell">
    <p class="eyebrow">Selected work</p>
    <h2 id="work-title">Systems built for real handoffs.</h2>
    <p>Three projects show product, platform, and domain depth without invented metrics.</p>
  </header>
  <div class="work__projects shell">
    {portfolioData.flagships.map((project, index) => (
      <ProjectCaseStudy
        project={project}
        image={projectImages[project.visualId]}
        index={index}
      />
    ))}
  </div>
</section>
```

- [ ] **Step 6: Add flagship layout CSS**

Implement full-width ruled project rows with:

- `.work` on `--color-deep` and `--color-paper`
- `.work__header` as a 9rem metadata column plus main copy at desktop
- `.project` grid `5rem minmax(18rem, 0.82fr) minmax(24rem, 1.18fr)`
- no card background or border radius around the row
- one top rule per project
- PEQA media on a near-black surface, FinButler on warm paper, Cobb on mist
- body copy capped at `68ch`
- project rows stacked below `56rem`
- hover scale at most `1.02`

- [ ] **Step 7: Verify and commit**

Run:

```bash
npm run check
npm run build
npm run test:e2e -- --grep "three evidence-led"
```

Expected: PASS.

```bash
git add scripts/capture-cobb-preview.mjs src/assets/images/projects/cobb-log-analyzer/analyze.png src/components/ProjectCaseStudy.astro src/pages/index.astro src/styles/global.css tests/portfolio.spec.ts
git commit -m "feat: add flagship project case studies"
```

---

### Task 6: Add supporting systems and the restrained operating statement

**Files:**
- Create: `src/components/SupportingSystems.astro`
- Create: `src/components/OperatingStatement.astro`
- Modify: `src/pages/index.astro`
- Modify: `src/styles/global.css`
- Modify: `tests/portfolio.spec.ts`

**Interfaces:**
- `SupportingSystems` consumes `systems: SupportingSystem[]`
- `OperatingStatement` has no props

- [ ] **Step 1: Add failing supporting-system tests**

Append:

```ts
test('credits upstream work and explains the reviewer tunnel flow', async ({ page }) => {
  await page.goto('/');

  const systems = page.getByRole('region', { name: 'Supporting systems' });
  await expect(systems.getByRole('heading', { name: 'PEQA OS' })).toBeVisible();
  await expect(
    systems.getByText('Production adaptation of the OpenAI Symphony specification.'),
  ).toBeVisible();
  await expect(systems.getByRole('link', { name: 'OpenAI Symphony specification' })).toHaveAttribute(
    'href',
    'https://github.com/openai/symphony',
  );
  await expect(
    systems.getByRole('heading', { name: 'Agentic Reviewer + Tunnel Service' }),
  ).toBeVisible();
  await expect(systems.getByRole('listitem')).toHaveCount(8);
});
```

Run and expect failure:

```bash
npm run test:e2e -- --grep "credits upstream"
```

- [ ] **Step 2: Implement `SupportingSystems.astro`**

Render one `<section aria-labelledby="supporting-title">` with:

- a section header and two ruled `<article>` rows
- PEQA OS evidence as a `<ul>`
- visible attribution and an external link named `OpenAI Symphony specification`
- Agentic Reviewer plus Tunnel Service flow as an ordered `<ol>`
- contribution copy beneath each row
- no source links to the private repositories

The component must branch on `system.evidence` versus `system.flow`, never render an empty list, and use the existing typed data.

- [ ] **Step 3: Implement `OperatingStatement.astro`**

Use this exact content:

```astro
<section class="operating" aria-labelledby="operating-title">
  <div class="operating__grid shell">
    <div>
      <p class="eyebrow">Operating practice</p>
      <h2 id="operating-title">Move with rigor.</h2>
    </div>
    <div>
      <p class="operating__lead">
        I align people, process, and tooling so teams can ship quickly without losing
        judgment, trust, or operational clarity.
      </p>
      <ol class="operating__practices">
        <li>Agents extend judgment instead of hiding it.</li>
        <li>Ownership, priorities, and feedback remain visible.</li>
        <li>Teaching improves how systems are explained and led.</li>
      </ol>
    </div>
  </div>
</section>
```

- [ ] **Step 4: Compose and style both sections**

Place `SupportingSystems` after selected work and `OperatingStatement` after it.

CSS requirements:

- supporting section uses warm paper, normal sentence-case headings, and one continuous top/bottom rule
- PEQA OS and reviewer/tunnel rows have different internal structures
- the reviewer flow uses an ordered grid on desktop and a linear list on mobile
- operating statement uses `--color-gate`
- no repeated card surfaces
- signal orange appears only on short labels and ordered markers

- [ ] **Step 5: Verify and commit**

Run:

```bash
npm run check
npm run build
npm run test:e2e -- --grep "credits upstream"
```

Expected: PASS.

```bash
git add src/components/SupportingSystems.astro src/components/OperatingStatement.astro src/pages/index.astro src/styles/global.css tests/portfolio.spec.ts
git commit -m "feat: add supporting systems"
```

---

### Task 7: Add experience, archive, contact, and footer

**Files:**
- Create: `src/components/ExperienceTimeline.astro`
- Create: `src/components/EarlierWorkArchive.astro`
- Create: `src/components/ContactSection.astro`
- Create: `src/components/SiteFooter.astro`
- Modify: `src/pages/index.astro`
- Modify: `src/styles/global.css`
- Modify: `tests/portfolio.spec.ts`

**Interfaces:**
- `ExperienceTimeline` consumes `entries: ExperienceEntry[]`
- `EarlierWorkArchive` consumes `projects: ArchiveProject[]`
- `ContactSection` consumes `contact: PortfolioData['contact']`

- [ ] **Step 1: Add failing completion tests**

Append:

```ts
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
  const contact = page.getByRole('region', { name: 'Contact' });
  await expect(contact.getByRole('link', { name: 'erick@agrazal.com' })).toHaveAttribute(
    'href',
    'mailto:erick@agrazal.com',
  );
  await expect(contact.getByRole('link', { name: '+507 6788 8134' })).toHaveAttribute(
    'href',
    'tel:+50767888134',
  );
});
```

Run and expect failure:

```bash
npm run test:e2e -- --grep "concise experience|direct contact"
```

- [ ] **Step 2: Implement the four components**

`ExperienceTimeline.astro`:

- section id `experience`
- heading `Experience and teaching`
- one ruled row per entry
- period, role plus organization, and summary
- no technology lists

`EarlierWorkArchive.astro`:

- heading `Earlier work`
- one native `<details>` per project
- `<summary>` contains name, source label, and technology list
- expanded content contains the edited description
- source links render only when `sourceUrl` exists

`ContactSection.astro`:

- section id `contact`
- heading `Let’s move something forward.`
- exact supporting sentence: `If you’re building an agentic product, leading an engineering organization, securing a platform, or untangling a difficult system, I’d like to hear about it.`
- email, phone, LinkedIn, and GitHub links

`SiteFooter.astro`:

- current year from `new Date().getFullYear()`
- name, Panama, and back-to-top link

- [ ] **Step 3: Compose and style the lower page**

Replace temporary experience/contact sections in `index.astro`.

CSS requirements:

- experience on deep near-black green with warm reverse text
- archive on warm paper, using rows rather than cards
- native disclosure marker remains visible and keyboard-operable
- contact uses signal orange as a committed closing surface
- links wrap on narrow screens
- footer remains part of the contact color field

- [ ] **Step 4: Verify and commit**

Run:

```bash
npm run check
npm run build
npm run test:e2e -- --grep "concise experience|direct contact"
```

Expected: PASS.

```bash
git add src/components/ExperienceTimeline.astro src/components/EarlierWorkArchive.astro src/components/ContactSection.astro src/components/SiteFooter.astro src/pages/index.astro src/styles/global.css tests/portfolio.spec.ts
git commit -m "feat: complete portfolio narrative"
```

---

### Task 8: Enforce responsive behavior, accessibility, reduced motion, and link integrity

**Files:**
- Modify: `tests/portfolio.spec.ts`
- Modify: `src/styles/global.css`
- Modify: components as test findings require

**Interfaces:**
- Produces: zero serious or critical axe violations
- Produces: zero horizontal overflow at 390, 768, and 1440 CSS pixels
- Produces: valid fragment targets and image dimensions

- [ ] **Step 1: Add the full quality gate**

Add imports:

```ts
import AxeBuilder from '@axe-core/playwright';
```

Append:

```ts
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
    images.filter((image) => !image.alt || image.width === 0 || image.height === 0).length,
  );
  expect(badImages).toBe(0);
});

test('configured external and contact links use safe schemes', async ({ page }) => {
  await page.goto('/');

  const hrefs = await page.locator('a[href]').evaluateAll((links) =>
    links.map((link) => link.getAttribute('href')).filter(
      (href): href is string => Boolean(href) && !href!.startsWith('#'),
    ),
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
  expect(await page.locator('html').evaluate((node) => getComputedStyle(node).scrollBehavior))
    .toBe('auto');
});
```

Run:

```bash
npm run test:e2e
```

Expected: at least one failure before responsive and accessibility cleanup.

- [ ] **Step 2: Fix every observed failure without disabling additional axe rules**

Required fixes include:

- explicit `aria-labelledby` on every named region
- one `h1` only
- logical heading order
- mobile header two-row layout
- project grids stacked below `56rem`
- body text minimum 16px on content surfaces
- 44px minimum touch targets
- long external URLs never shown as raw overflowing text
- `details summary` visible focus and pointer affordance
- no fixed widths larger than the viewport

The temporary `color-contrast` axe disable is permitted only because axe cannot resolve all OKLCH and `color-mix()` values reliably. Manually verify contrast with rendered computed colors.

- [ ] **Step 3: Run the complete local quality gate**

Run:

```bash
npm run test:unit
npm run check
npm run build
npm run test:e2e
```

Expected: every command exits 0.

- [ ] **Step 4: Commit the quality pass**

```bash
git add src tests
git commit -m "test: enforce portfolio quality gates"
```

---

### Task 9: Generate and wire the finished social preview

**Files:**
- Create: `public/og.png`
- Modify: `src/layouts/BaseLayout.astro`
- Modify: `src/pages/index.astro`
- Modify: `tests/portfolio.spec.ts`

**Interfaces:**
- Produces: one validated 1200 by 630 social card
- Produces: absolute Open Graph and X image metadata

- [ ] **Step 1: Freeze the social-card brief from the rendered site**

Use this exact generation brief:

```text
Create a complete 1200x630 social preview image for Erick Agrazal's portfolio.
Use the finished Canal Control design: mineral mist background, deep teal ink,
sparse signal orange, and a small gate-green accent. The exact primary text is
"Erick Agrazal" and "Engineering leader and product builder". Add the exact
supporting line "Panama · Agent-native products · Teams that move with rigor".
Use bold condensed industrial typography for the name, restrained monospace for
the supporting line, full-width structural rules, and one short orange signal
bar. Do not use gradient text, glass effects, fake interfaces, code windows,
metrics, portraits, logos, boats, waves, maps, flags, or extra text. Keep all
text inside generous safe margins and make it legible in small link previews.
```

Call image generation exactly once with this prompt.

- [ ] **Step 2: Inspect text and dimensions**

Verify:

- image dimensions are 1200 by 630
- all three exact text strings are present and spelled correctly
- no invented text appears
- contrast and small-preview legibility are acceptable

If the result is unusable, make one retry only with a correction prompt that names the exact defect. If the retry is still unusable, omit `og:image` and `twitter:image` rather than shipping a fallback.

- [ ] **Step 3: Save and wire the approved image**

Save the validated file as `public/og.png`.

Pass `socialImage="/og.png"` to `BaseLayout` and extend metadata with:

```astro
{socialImage && <meta property="og:image:type" content="image/png" />}
{socialImage && <meta property="og:image:width" content="1200" />}
{socialImage && <meta property="og:image:height" content="630" />}
{socialImage && (
  <meta
    property="og:image:alt"
    content="Erick Agrazal, engineering leader and product builder in Panama"
  />
)}
{socialImage && (
  <meta
    name="twitter:image:alt"
    content="Erick Agrazal, engineering leader and product builder in Panama"
  />
)}
```

- [ ] **Step 4: Add and run metadata assertions**

Assert absolute `https://erickagrazal.com/og.png`, width `1200`, height `630`, and both alt tags.

Run:

```bash
npm run build
npm run test:e2e -- --grep "canonical metadata"
```

Expected: PASS.

- [ ] **Step 5: Commit the social preview**

```bash
git add public/og.png src/layouts/BaseLayout.astro src/pages/index.astro tests/portfolio.spec.ts
git commit -m "feat: add portfolio social preview"
```

---

### Task 10: Replace the legacy delivery surface and verify the nginx image

**Files:**
- Modify: `Dockerfile`
- Create: `.dockerignore`
- Delete after verification: `index.html`
- Delete after verification: `static/`
- Modify: `README.md`

**Interfaces:**
- Produces: nginx image containing only Astro `dist/`
- Preserves: `docker build -t erick-portfolio:local .`

- [ ] **Step 1: Write the multi-stage Dockerfile**

Replace `Dockerfile`:

```dockerfile
FROM node:22.23.1-alpine AS build
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:1.29-alpine
COPY --from=build /app/dist/ /usr/share/nginx/html/
EXPOSE 80
```

Create `.dockerignore`:

```dockerignore
.git
.agents
.superpowers
.tmp
dist
node_modules
playwright-report
test-results
docs
```

- [ ] **Step 2: Update the README**

Replace the one-line README with:

````md
# Erick Agrazal Portfolio

Static Astro portfolio for Erick Agrazal, focused on engineering leadership,
agent-native products, teaching, and selected systems work.

## Development

```bash
npm install
npm run dev
```

## Verification

```bash
npm run test:unit
npm run check
npm run build
npm run test:e2e
```

## Container

```bash
docker build -t erick-portfolio:local .
docker run --rm -p 8080:80 erick-portfolio:local
```
````

- [ ] **Step 3: Verify all preserved legacy content before deletion**

Run:

```bash
rg -n "SAP Reporter|Medical Provider|Control EDS|Personal Portfolio|AskMe" src/data/portfolio.ts
test -f src/assets/images/erick/portrait.jpg
test -f src/assets/images/projects/finbutler/overview.png
test -f src/assets/images/projects/peqa/identity.png
```

Expected: five archive names found and all assets exist.

- [ ] **Step 4: Remove the verified legacy surface**

Run:

```bash
git rm index.html
git rm -r static
```

Expected: only the old HTML, styles, scripts, plugins, and copied source images are removed. The new `src/assets` copies remain.

- [ ] **Step 5: Run the complete application and container gate**

Run:

```bash
npm run test:unit
npm run check
npm run build
npm run test:e2e
docker build -t erick-portfolio:local .
docker run --rm -d --name erick-portfolio-check -p 8080:80 erick-portfolio:local
curl --fail --silent http://127.0.0.1:8080/ | rg "I lead engineering teams"
docker stop erick-portfolio-check
```

Expected: all commands pass; curl finds the headline; the temporary container is stopped.

- [ ] **Step 6: Confirm no legacy references remain**

Run:

```bash
rg -n "bootstrap|jquery|font-awesome|isotope|flexslider|easy-pie-chart" dist src package.json
```

Expected: no matches.

- [ ] **Step 7: Commit the migration**

```bash
git add Dockerfile .dockerignore README.md package.json package-lock.json
git add -u
git commit -m "build: replace legacy portfolio delivery"
```

---

### Task 11: Perform final visual QA and publish a production Sites version

**Files:**
- Create or update only if Sites does so: `.openai/hosting.json`
- Modify only for verified defects: site source and tests

**Interfaces:**
- Produces: validated desktop, tablet, and mobile render
- Produces: one saved Sites version and production deployment URL

- [ ] **Step 1: Start the verified development server**

Run:

```bash
npm run dev -- --host 127.0.0.1
```

Keep the process running and use the exact printed local URL.

- [ ] **Step 2: Inspect in the T3 collaborative preview**

Open the exact local URL once. Inspect:

- 390 by 844
- 768 by 1024
- 1440 by 1000
- hero crop and hierarchy
- FinButler and PEQA visual continuity
- Cobb evidence labels and chart legibility
- PEQA OS attribution
- reviewer and tunnel system flow
- archive keyboard disclosures
- focus states and reduced motion

Record screenshots only because browser validation is an approved acceptance criterion.

- [ ] **Step 3: Fix only evidence-backed defects and rerun the full gate**

For each defect, add or strengthen a Playwright assertion before editing source. Then run:

```bash
npm run test:unit
npm run check
npm run build
npm run test:e2e
```

Expected: all pass after the fix.

- [ ] **Step 4: Commit final QA fixes**

If source changed:

```bash
git add src tests public package.json package-lock.json
git commit -m "fix: polish responsive portfolio"
```

If no source changed, do not create an empty commit.

- [ ] **Step 5: Save and deploy through Sites**

Invoke the `sites:sites-hosting` skill and follow its current instructions.

Required deployment safeguards:

1. Read `.openai/hosting.json` first if it exists.
2. Reuse its opaque `project_id`; never invent or transform an ID.
3. Create a Sites project no more than once when no project exists.
4. Push the exact final source state before saving a version.
5. Use the commit SHA that identifies that pushed state.
6. Deploy only the saved version.
7. Inspect deployment status until terminal.

Expected: a production Sites URL with a successful deployment status.

- [ ] **Step 6: Final verification and handoff**

Verify the deployed URL contains:

- exact builder-leader headline
- all three flagship projects
- both supporting system stories
- five approved archive projects
- canonical and social metadata

Report:

- deployed URL
- final commit SHA
- verification commands and pass counts
- any remaining domain cutover work, without changing DNS unless separately authorized
