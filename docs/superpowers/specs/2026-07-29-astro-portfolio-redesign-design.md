# Astro Portfolio Redesign Design

**Date:** 2026-07-29

**Status:** Approved for implementation planning

**Design direction:** Canal Control

**Primary audience:** Engineering leaders, technical founders, and product-minded collaborators evaluating Erick as a builder-leader

## Objective

Replace the legacy Bootstrap and jQuery portfolio with a custom Astro site that presents Erick Agrazal as a builder-leader: an engineering director, hands-on product builder, founder, and professor.

FinButler and PEQA.dev are the two flagship personal projects. Existing portfolio projects remain available as a compact earlier-work archive. The result must feel specific to Erick, Panama, and the systems he builds, while avoiding the visual and verbal patterns commonly associated with generated AI portfolios.

## Success Criteria

The finished portfolio must:

1. Explain Erick's builder-leader identity within the first viewport.
2. Treat FinButler and PEQA.dev as evidence-led case studies, not generic project cards.
3. Make engineering leadership and university teaching legible without reproducing a long resume.
4. Preserve the existing earlier projects in a compact archive.
5. Use custom Astro components and generate a static site with no client framework.
6. Meet the accessibility, responsive, testing, metadata, and deployment requirements in this specification.
7. Remove Bootstrap, jQuery, Font Awesome, Isotope, Flexslider, and other legacy presentation dependencies from the generated site.

## Brand Register and Physical Scene

This is a brand-register site. The interface itself communicates judgment, personality, and craft.

The physical scene is a technical founder or engineering executive reviewing Erick's work on a laptop during the workday. The page needs daylight clarity, confident hierarchy, and enough texture to feel authored. This leads to a light-dominant theme with a deep project section rather than an always-dark AI-tool aesthetic.

## Positioning and Voice

The primary positioning is:

> I lead engineering teams and build agent-native products.

Supporting copy:

> Based in Panama, I turn complex product and delivery problems into systems that teams can operate, trust, and improve.

The voice is direct, calm, practical, and evidence-led. It must not rely on vague transformation language, inflated claims, or decorative technical jargon.

### Copy Rules

- Prefer concrete nouns and active verbs.
- Describe what Erick led, built, or taught.
- Do not use em dashes.
- Do not repeat the same idea in a heading and its introductory paragraph.
- Avoid generic slogans such as "proof over positioning," "innovation at scale," or "building the future."
- Preserve factual uncertainty. Do not invent user counts, revenue, performance gains, clients, or business outcomes.
- Use sentence case for headings except the display headline.
- Keep body text between 60 and 72 characters per line.

## Visual Direction: Canal Control

The visual concept draws from Panama's relationship with systems movement, gates, handoffs, and coordination. It must not use boats, waves, maps, flags, or tourist imagery.

The canal metaphor is limited to three structural moments:

1. A restrained signal indicator in the header.
2. The transition into selected work.
3. The two flagship project divisions.

Other sections use normal language and conventional information hierarchy. The interface must not label every section as a flow, lock, gate, node, or system.

### Color Strategy

Use a full-palette strategy with four explicit roles:

| Role | CSS token | Initial value | Use |
|---|---|---:|---|
| Mist | `--color-mist` | `oklch(0.92 0.018 160)` | Primary daylight canvas |
| Deep teal | `--color-deep` | `oklch(0.27 0.040 175)` | Selected-work region and dark text |
| Signal orange | `--color-signal` | `oklch(0.65 0.185 35)` | Navigation indicator, active states, and sparse emphasis |
| Gate green | `--color-gate` | `oklch(0.82 0.115 115)` | One operating-statement surface and PEQA continuity |
| Warm paper | `--color-paper` | `oklch(0.96 0.012 95)` | Reverse text and archive surface |

Signal orange remains below roughly 10 percent of the visible surface. No token resolves to pure black or pure white.

### Typography

- Primary family: Archivo Variable for display, headings, and body text.
- Utility family: IBM Plex Mono for short metadata, dates, and navigation only.
- Bundle both families through `@fontsource-variable/archivo` and `@fontsource/ibm-plex-mono`; the finished site must not require a Google Fonts request.
- The display headline may use uppercase. Section headings and case-study titles use sentence case.
- Utility text must not exceed roughly 15 percent of visible copy.
- Heading steps use at least a 1.25 scale ratio and meaningful weight contrast.

### Layout

- Maximum content width: 88rem.
- Desktop page margins: responsive clamp from 1.25rem to 3.5rem.
- Hero: asymmetric text and portrait composition.
- Selected work: two large evidence-led project divisions separated by full-width rules, not floating cards.
- Operating statement: one concise statement plus three supporting practices.
- Experience: compact chronological rows with leadership and teaching emphasized.
- Earlier work: dense archive rows with progressive detail, not an identical card grid.
- Contact: a direct closing section with email, phone, LinkedIn, and GitHub.

### Prohibited Treatments

- No gradient text.
- No decorative glassmorphism.
- No colored side-stripe cards.
- No hero-metric template.
- No repeated icon-heading-description card grids.
- No nested cards.
- No modal project details.
- No decorative numbering where order has no meaning.
- No generic dark grid or neon console as the primary visual language.

## Information Architecture

The single page uses this order:

1. Skip link
2. Header navigation
3. Hero
4. Selected work
   - FinButler
   - PEQA.dev
5. Operating statement
6. Experience and teaching
7. Earlier-work archive
8. Contact
9. Footer

The header links to `#work`, `#experience`, and `#contact`. The logo or name returns to `#top`.

## Content Design

### Hero

Required content:

- Name: Erick Agrazal
- Primary positioning: "I lead engineering teams and build agent-native products."
- Supporting paragraph from the positioning section
- Compact role line: "Director of Engineering · Product builder · Professor"
- Primary action: "View selected work"
- Secondary action: "Start a conversation"
- Current portrait from `static/images/profile-image-erick.jpg`

The portrait is presented as documentary evidence, not as a decorative floating avatar.

### FinButler Case Study

Required content:

- Label: "Personal product"
- Name: FinButler
- URL: `https://finbutler.ai`
- One-sentence description: "A finance workspace where people, accountants, and AI agents work from the same numbers, permissions, and audit trail."
- Problem: financial work is fragmented across dashboards, files, assistants, and handoffs.
- System: shared workspaces, scoped roles, finance workflows, embedded agents, and a hosted MCP server.
- Evidence:
  - Active beta product
  - Web, mobile, backend, OCR, and infrastructure surfaces
  - Hosted streamable HTTP MCP integration
  - Permission and audit controls shared by people and agents
- Contribution label: "Product direction · architecture · engineering · operations"
- Visual source: copy `../finbutler-ai/finbutler-ai-landing/public/og.png`.
- Image alt text: "FinButler bowtie identity and agent-native finance workspace positioning."

No outcome metric may be shown unless it exists in the source repository or Erick explicitly provides it.

### PEQA.dev Case Study

Required content:

- Label: "Independent project"
- Name: PEQA.dev
- URL: `https://peqa.dev`
- One-sentence description: "A boutique engineering studio for founders and teams that need working products, automation, and infrastructure."
- Problem: teams often need implementation and operational clarity rather than strategy-only deliverables.
- System: a focused studio identity spanning AI systems, fintech, automation, infrastructure, and product engineering.
- Evidence:
  - Live public site
  - Custom identity and responsive landing experience
  - Clear capability and contact surface
- Contribution label: "Positioning · identity · frontend engineering"
- Visual source: copy `../website/public/peqa.png`.
- Image alt text: "PEQA.dev wordmark on its dark studio identity."

The case study must not imply client results or engagements that are not documented.

### Operating Statement

Use one headline:

> Move with rigor.

Use one short paragraph explaining that Erick aligns people, processes, and tooling so teams can ship quickly without losing judgment, trust, or operational clarity.

Support it with three practices:

1. Agents extend judgment instead of hiding it.
2. Ownership, priorities, and feedback remain visible.
3. Teaching improves how systems are explained and led.

This section must not become a grid of manifesto cards.

### Experience and Teaching

Show three chronological groups:

1. `2020–Present`: Director of Engineering, Intechideas International
2. `2016–Present`: Associate Professor, Universidad Tecnológica de Panamá
3. `2013–2020`: Selected product and engineering roles

Each group has a one-sentence summary. Detailed technology lists are removed from the primary timeline.

### Earlier-Work Archive

Preserve the existing projects:

- SAP Reporter
- Medical Provider
- Reparaciones
- Control EDS
- Event Tracker and Crawler
- Personal Portfolio
- AskMe
- RPC Feed

Each archive row contains:

- Project name
- One-sentence description edited for grammar and clarity
- Technology summary
- Source status or GitHub link when currently available
- Existing screenshot when useful

The default view remains compact. Each archive item uses a native `<details>` element to reveal its description without JavaScript or a modal.

### Contact

Required contact methods:

- `erick@agrazal.com`
- `+507 6788 8134`
- `https://www.linkedin.com/in/erickagrazal/`
- `https://github.com/ErickAgrazal/`

The closing heading is:

> Let’s move something forward.

The supporting copy mentions agentic products, engineering leadership, secure platforms, and difficult systems that need clarity.

## Astro Architecture

The site uses Astro static output with TypeScript strict mode and no React, Vue, or other client framework.

### Files and Responsibilities

| File | Responsibility |
|---|---|
| `src/pages/index.astro` | Compose the homepage sections in narrative order |
| `src/layouts/BaseLayout.astro` | Document shell, metadata, canonical URL, social tags, fonts, and global styles |
| `src/components/SiteHeader.astro` | Skip link, name, section navigation, and signal indicator |
| `src/components/Hero.astro` | Builder-leader positioning, portrait, and primary actions |
| `src/components/ProjectCaseStudy.astro` | Render one evidence-led flagship project |
| `src/components/OperatingStatement.astro` | Concise operating philosophy and three practices |
| `src/components/ExperienceTimeline.astro` | Render leadership and teaching chronology |
| `src/components/EarlierWorkArchive.astro` | Render compact native-details archive rows |
| `src/components/ContactSection.astro` | Contact heading, methods, and professional links |
| `src/components/SiteFooter.astro` | Copyright, location, and utility links |
| `src/data/portfolio.ts` | Typed site, project, experience, archive, and contact content |
| `src/styles/global.css` | Tokens, reset, typography, shared layout, focus, motion, and responsive rules |
| `src/scripts/section-indicator.ts` | Optional progressive enhancement for the active header signal |
| `tests/portfolio.spec.ts` | Content, accessibility, responsive, metadata, and link smoke tests |

Astro component styles may remain scoped when they are unique to one component. Tokens, typography, shared layout primitives, and responsive foundations belong in `global.css`.

### Content Types

`src/data/portfolio.ts` exports:

- `SiteProfile`
- `ProjectCaseStudy`
- `ExperienceEntry`
- `ArchiveProject`
- `ContactDetails`

Every flagship project requires a name, label, URL, summary, problem statement, system statement, evidence list, contribution label, image path, and image alt text.

A build-time assertion rejects empty required strings, empty flagship evidence lists, duplicate project IDs, non-HTTPS external project URLs, and missing image alt text.

### Assets

Implementation copies approved assets into this repository under:

- `public/images/erick/`
- `public/images/projects/finbutler/`
- `public/images/projects/peqa/`
- `public/images/projects/archive/`

The built portfolio must not depend on sibling repositories at runtime. Sibling repositories are source references only.

Images use explicit dimensions to prevent layout shift. Local raster assets are imported through Astro's `Image` component so the build emits optimized responsive sources.

## Interaction Design

The site works fully without JavaScript.

One progressive enhancement uses `IntersectionObserver` to update the header signal and `aria-current` state as the reader enters `work`, `experience`, and `contact`.

Interaction rules:

- Animate only `transform` and `opacity`.
- Use exponential ease-out timing.
- No bounce or elastic motion.
- Project media may scale by at most 1.02 on pointer hover.
- Link and button focus states remain visible against every surface.
- `prefers-reduced-motion: reduce` disables nonessential transitions and smooth scrolling.
- Touch targets are at least 44 by 44 CSS pixels.

## Responsive Behavior

### Desktop, 64rem and wider

- Asymmetric hero with text and portrait.
- Wide project divisions with copy and media side by side.
- Sticky header and active section signal.
- Timeline rows use period, role, and summary columns.

### Tablet, 45rem to 63.99rem

- Hero remains two-column from 56rem upward and stacks from 45rem through 55.99rem.
- Project media remains beside copy from 56rem upward and moves below copy from 45rem through 55.99rem.
- Timeline uses two columns.

### Mobile, below 45rem

- Linear hero order: role, headline, supporting copy, actions, portrait.
- Header uses two rows: the name on the first row and the three visible anchor links on the second. There is no hamburger or modal menu.
- Case-study copy precedes project media.
- Timeline and archive become single-column rows.
- No content requires horizontal scrolling at 320 CSS pixels.

## Accessibility

The implementation must include:

- Semantic landmarks and a logical heading outline.
- A skip link targeting the main content.
- Keyboard-operable navigation and native archive disclosures.
- Visible `:focus-visible` styles.
- Text and controls meeting WCAG 2.2 AA contrast.
- Descriptive alt text for informative images and empty alt text for decorative images.
- No color-only communication.
- Current section indication using both a visual state and `aria-current`.
- At most one `h1`.
- Accessible names for icon-only or abbreviated links.

## Metadata and Social Preview

The canonical site URL is `https://erickagrazal.com`.

Required metadata:

- Title: `Erick Agrazal · Engineering leader and product builder`
- Description: `Engineering leader, product builder, and professor in Panama. Building agent-native products, reliable platforms, and teams that move with rigor.`
- Canonical URL
- Open Graph title, description, URL, type, image, image dimensions, and image alt text
- X summary-large-image metadata
- Theme color matching the mist surface
- Person JSON-LD with name, URL, job title, location country, and same-as links

Create one finished 1200 by 630 social-preview image after the visual implementation is stable. It must use the final palette, the actual positioning statement, and the same typographic treatment as the site. If its text is incorrect or illegible after one retry, omit the image metadata rather than shipping a generic fallback.

## Build and Deployment

The repository becomes a standard Astro project:

- Package manager: npm
- Output mode: static
- Build directory: `dist/`
- Development command: `npm run dev`
- Type and Astro validation: `npm run check`
- Production build: `npm run build`
- Browser tests: `npm run test:e2e`

The Dockerfile becomes a multi-stage build:

1. Node stage installs locked dependencies and runs the production build.
2. nginx stage copies only `dist/` into `/usr/share/nginx/html`.

The final image must not copy source files, sibling repositories, `.agents`, `.superpowers`, or development dependencies into the nginx document root.

## Testing and Acceptance

### Automated Checks

1. `npm run check` succeeds with no Astro or TypeScript errors.
2. `npm run build` produces `dist/index.html`.
3. Playwright runs at 390 by 844, 768 by 1024, and 1440 by 1000.
4. The page has no horizontal overflow at any tested viewport.
5. Automated accessibility checks report no serious or critical violations.
6. Every internal fragment link resolves to an existing ID.
7. Required external project and contact links have valid HTTPS or mail/tel schemes.
8. Every informative image has nonempty alt text and explicit dimensions.
9. Metadata, canonical URL, Open Graph fields, and Person JSON-LD are present.
10. The generated HTML contains no Bootstrap, jQuery, Font Awesome, Isotope, or Flexslider references.

### Visual Review

Review the rendered site at phone, tablet, and desktop widths for:

- Hero hierarchy and portrait crop
- Project evidence readability
- FinButler and PEQA brand continuity
- Signal orange restraint
- Section rhythm without repeated card grids
- Keyboard focus visibility
- Reduced-motion behavior
- Archive disclosure usability
- Long copy and link wrapping

## Migration and Preservation

Implementation replaces the current root `index.html` and legacy presentation assets after the Astro version passes the acceptance checks.

Preserve:

- The original portrait.
- Existing archive screenshots that remain useful.
- Current public contact methods.
- Existing GitHub links.
- The repository's nginx deployment model.

Remove from the active built surface:

- Bootstrap
- jQuery
- Font Awesome
- Isotope
- Flexslider
- Easy Pie Chart
- Theme switcher files
- Duplicate legacy stylesheets

Legacy files may be deleted only after the Astro build and archive content are verified. The repository history remains the recovery path.

## Out of Scope

- A CMS or admin interface
- Blog publishing
- Authentication
- Runtime APIs
- Analytics migration
- Localization
- Separate project-detail routes
- Invented project metrics or testimonials
- Redesigning FinButler or PEQA.dev themselves
