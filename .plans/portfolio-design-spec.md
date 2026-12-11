# Portfolio-2026 design specification

## 1. Purpose and visual direction

Portfolio-2026 (`https://sahilregonda.com`) presents Sahil Regonda's engineering background, four internships, and thirteen 2026 systems, AI/ML, product, and hardware projects for fast recruiter scanning and deeper technical inspection.

The site follows the Computational Atelier direction:
- Default dark graphite theme with ivory typography, cool blue-violet primary accent, and warm amber highlight.
- Warm ivory light theme activated automatically via `prefers-color-scheme: light`, with deepened cobalt blue accent and darker artwork ink for legibility.
- Static-first Next.js App Router pages (`/` and all 13 `/<id>` routes) with real local screenshots, labeled evidence provenance, and explicit project limits.
- Plain, factual prose with no em dashes, no invented metrics, no preloader, no scroll hijacking, and no contact form.

## 2. Semantic tokens and theme pairing

All color and artwork tokens live in `src/index.css` as HSL CSS custom properties consumed by Tailwind:

| Token | Dark theme (default) | Light theme (`prefers-color-scheme: light`) | Role |
|---|---|---|---|
| `--background` | `220 29% 6%` | `43 27% 95%` | Page canvas |
| `--foreground` | `223 45% 97%` | `216 35% 14%` | Primary copy and headings |
| `--card` / `--popover` | `220 27% 11%` | `0 0% 100%` | Screenshot frames, code blocks, dialog surface |
| `--secondary` | `217 17% 77%` | `214 20% 34%` | Secondary prose and navigation links |
| `--muted-foreground` | `216 14% 62%` | `214 14% 40%` | Metadata, dates, provenance labels, captions |
| `--accent` | `225 100% 79%` | `223 58% 45%` | Interactive links, active area filter, primary accents |
| `--accent-foreground` | `220 29% 6%` | `0 0% 100%` | Text on active accent fills |
| `--highlight` | `30 72% 70%` | `22 65% 37%` | Result callout rule and warm artwork cells |
| `--border` / `--input` | `218 21% 24%` | `216 20% 85%` | Hairline rules and control outlines |
| `--ring` | `225 100% 79%` | `223 58% 45%` | Keyboard `:focus-visible` outline (`2px solid`, `3px` offset) |
| `--art-ink` | `225 100% 79%` | `225 60% 35%` | Hero SVG graph, waveform, and matrix fill |
| `--art-stroke-width` | `1.2px` | `1.6px` | Non-scaling stroke width on hero SVG paths |
| `--art-branch-opacity` | `0.65` | `0.78` | Branch path opacity for contrast in both themes |

## 3. Typography and layout grid

- **Heading font:** Playfair Display (`500`, `600`, `700`) with tight tracking (`tracking-tight`).
- **Body font:** Inter (`400`, `500`, `600`), `16px` to `17px` body copy with relaxed line height.
- **Technical metadata font:** JetBrains Mono (`400`, `500`), reserved for degree metadata, project area/status tags, location/availability, filter counts, and code commands. Numeric results use `tabular-nums`.
- **Container and grid:** `max-w-[1200px]` shell with `px-5` (`20px`) mobile gutters and `md:px-12` (`48px`) desktop gutters. Desktop uses a 12-column grid for the hero, selected work, and about sections; prose stays within `max-w-2xl` / `max-w-[56rem]`.
- **Responsive reflow:** Single column at `390px` mobile width with `0px` horizontal overflow (`scrollWidth === viewport width`), comfortable `44px` (`min-h-11` / `size-11`) touch targets on navigation controls and dialog triggers.

## 4. Homepage architecture (`src/screens/Index.tsx`)

1. **Skip link (`src/app/layout.tsx`):** Visually hidden until focused; jumps to `#main-content` (`tabIndex={-1}`).
2. **Navbar (`src/components/Navbar.tsx`):** Sticky `56px` (`h-14`) bar with wordmark (`#top`), Work, Experience, All projects, About, Contact, and external GitHub link. On compact widths, a `44x44` menu button toggles `#main-nav-links` (`aria-expanded`, `aria-controls`); `Escape` closes the menu and restores focus to the button.
3. **Hero (`src/components/HeroSection.tsx`):** Decorative circular sunset photo (`src/assets/profile.png`, `alt=""`), University of Toronto degree and graduation metadata, `h1` name, role line, internship summary, direct Email/LinkedIn/GitHub links, location/citizenship/2027 internship line, and `SystemsArt` SVG.
4. **Hero artwork (`src/components/SystemsArt.tsx`):** Deterministic seeded (`20261211`) SVG (`viewBox="0 90 640 240"`) moving from a branching graph into parallel waveforms and a 6x6 processing-cell matrix, visible on desktop and compact screens (`vectorEffect="non-scaling-stroke"`).
5. **Selected work (`src/components/FeaturedWork.tsx`):** Asymmetric editorial layout for four featured projects (SensorLake wide, Forkcache 7-col, Onboard 5-col, Chronos wide-reversed) with local demo screenshots, labeled primary results, case-study links, and GitHub links.
6. **Experience (`src/components/ExperienceSection.tsx`):** Dated reverse-chronological list of four internships (Seagulls Labs, Applied Optimal Inc., Inclusifai, PashMotors) sourced from `MASTER-CONTEXT.md`.
7. **All projects (`src/components/ProjectsSection.tsx`):** All 13 projects from `content/projects/*.json` in a responsive 1/2/3-column grid with area filter buttons (`All`, `AI / ML`, `Systems`, `Product`, `Hardware`) persisted in `?area=`, live-region count announcements, and five earlier projects underneath with native `<details>` disclosures.
8. **About (`src/components/AboutSection.tsx`):** Linked from `#about`, containing only verified education, Youreka Research Awards (1st place 2022, 3rd place 2023), and AWS Cloud Practitioner facts from `MASTER-CONTEXT.md`.
9. **Contact (`src/components/ContactSection.tsx`) and footer:** Direct Email, LinkedIn, and GitHub links without a form.

## 5. Case-study template (`src/components/projects/ProjectDetail.tsx`)

All 13 routes (`/onboard`, `/forkcache`, `/axiom`, `/dropqueue`, `/fleetsim`, `/vitalshift`, `/breakpoint`, `/rota`, `/sensorlake`, `/cataloglift`, `/chronos`, `/chipforge`, `/sec-document-copilot`) are statically generated via `generateStaticParams` with `dynamicParams = false` (unknown slugs return `404` via `src/screens/NotFound.tsx`).

Each page follows one consistent reading column (`max-w-[56rem]` inside `max-w-[1200px]`):
- Header with `Sahil Regonda` home link and `All projects` (`/#projects`) link (`min-h-11` targets).
- Title block: area and status label, `h1` title, one-line tagline, `Source on GitHub` link (plus optional verified demo/video/paper links).
- **Demo screenshots (`src/components/projects/ScreenshotGallery.tsx`):** Captioned responsive figures (`md:grid-cols-[2fr_1fr]` when multiple captures exist). Clicking or pressing Enter on a figure opens a Radix Dialog (`@radix-ui/react-dialog`) with title, caption, keyboard-scrollable preview region (`tabIndex={0}`), `44x44` close button, `Open original image` link, `Escape` dismissal, and focus restoration to the trigger.
- **The problem**, **Architecture** (data-flow summary), and **How it works** (three sourced highlights).
- **Results:** Tabular values paired with provenance labels (`Measured`, `Simulated`, `Modeled`, `Estimated`) and direct links to the source `README.md` in each repository. Projects without reported benchmarks state `No results yet.`.
- **Stack**, **Status and limits**, **Run the demo** (prerequisites, commands, expected outcome, README link), and **Next project** sequential navigation.

## 6. Metadata and share cards

- `src/lib/metadata.ts` generates per-route canonical URLs (`alternates.canonical`), Open Graph metadata (`og:url`, `og:title`, `og:description`, `1200x630` `og:image`), and `summary_large_image` Twitter metadata for `/` and all 13 `/<id>` routes under `https://sahilregonda.com`.
- `scripts/build-social-cards.mjs` renders `public/social/home.jpg` and `public/social/<id>.jpg` (`1200x630` JPEG) from real project screenshots in `public/projects/`.
- `scripts/sync-project-media.mjs` copies local demo screenshots from sibling repositories without touching private repos during builds.

## 7. Motion and reduced-motion behavior

- Core text, links, and navigation appear at `0ms` with no entrance delay.
- `SystemsArt` runs one decorative `650ms ease-out` stroke draw (`.art-line`) and a `650ms` cell fade delayed `350ms` (`.art-cell`).
- `@media (prefers-reduced-motion: reduce)` sets `animation: none`, `stroke-dashoffset: 0`, `opacity: 1`, and `html { scroll-behavior: auto; }`.
- `html` sets `scroll-padding-top: 4rem` so sticky header height (`3.5rem`) does not obscure focused controls or anchor targets.

## 8. Accessibility, verification and release gate

- **Automated content and route suite (`npm run test:content`):** 21 tests verifying JSON schema validity across all 13 projects, result provenance kinds, local screenshot existence and captions, reproduction commands, 200 status on all 13 routes, 404 on unknown routes, canonical and Open Graph/Twitter share metadata and JPEG responses on all 14 routes, and absence of em dashes on the homepage.
- **Browser, axe-core and keyboard audit:** Verified with Playwright (Chrome) and `axe-core` (WCAG 2.0/2.1/2.2 A and AA) on `/`, `/sensorlake`, and `/chronos` in dark and light themes at `1440px` and `390px` (12 views), plus open mobile menu and open screenshot zoom dialogs: 0 axe violations, 0 horizontal overflow, working skip link, filter URL/focus preservation, mobile menu Escape focus restore, dialog Escape focus restore, and confirmed Chronos lazy image load on scroll.
- **Build footprint:** Next.js 14 production build (`npm run build`) generates 17 static pages with `122 kB` First Load JS on `/` and `115 kB` on `/[id]`.
- **Release policy:** All changes stay on branch `human/portfolio-revamp`. Merging to `main` deploys `https://sahilregonda.com` and requires explicit owner approval.
