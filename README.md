# Sahil Regonda's portfolio

Next.js, TypeScript, Tailwind CSS and shadcn/ui. The homepage includes experience, selected work and a collection of 13 project pages with reproducible evidence, screenshots and explicit limitations.

## Run locally

Use Node.js 22 or newer.

```sh
npm ci
npm run dev
```

## Verify the production build

```sh
npm run build
npm run start -- --port 3100
```

In a second terminal:

```sh
npm run test:content
```

The page tests use `http://127.0.0.1:3100` by default. Set `PORTFOLIO_URL` to test another running deployment. They verify the homepage, all 13 project routes and an unknown route's 404 response. Content checks validate project metadata, result provenance labels and local screenshot files.

## Project content

Each `content/projects/<id>.json` file supplies a project page. Results distinguish measured, simulated, modeled and estimated evidence. Source links open the corresponding repository document. Published results describe the fixture, simulator or historical evaluation that produced them; they do not imply production adoption or hardware performance.

The screenshots in `public/projects/` are captures from local application demos. To refresh them from sibling checkouts without accessing private repositories during the site build:

```sh
node scripts/sync-project-media.mjs C:/dev/portfolio
```

The importer reports missing captures. Refresh narrative and result fields against each repository's README separately, then rerun the build and content checks. Demo, video and paper links stay null until a real destination exists.

Regenerate the Open Graph and Twitter cards after changing a project title, tagline or cover screenshot. The generator uses installed Chrome and accepts the absolute path to a Playwright module.

```sh
node scripts/build-social-cards.mjs C:/dev/portfolio/Forkcache/node_modules/playwright
```

Work on `human/portfolio-revamp`. A Vercel preview verifies the hosted build before an approved merge updates the live site.
