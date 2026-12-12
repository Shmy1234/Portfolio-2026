import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const portfolioUrl = process.env.PORTFOLIO_URL ?? "http://127.0.0.1:3100";
const response = await fetch(portfolioUrl);
assert.equal(response.ok, true, `Expected ${portfolioUrl} to respond successfully`);
const page = await response.text();

async function checkShareMetadata(html, path, card) {
  const canonical = new URL(path, "https://sahilregonda.com");
  const canonicalUrl = canonical.pathname === "/" ? canonical.origin : canonical.href;
  const image = new URL(`/social/${card}.jpg`, canonical);
  assert.ok(html.includes(`rel="canonical" href="${canonicalUrl}"`), `Missing canonical URL for ${path}`);
  assert.ok(html.includes(`property="og:url" content="${canonicalUrl}"`), `Missing Open Graph URL for ${path}`);
  assert.ok(html.includes(`property="og:image" content="${image.href}"`), `Missing Open Graph image for ${path}`);
  assert.ok(html.includes(`name="twitter:image" content="${image.href}"`), `Missing Twitter image for ${path}`);
  const asset = await fetch(new URL(image.pathname, portfolioUrl));
  assert.equal(asset.status, 200, `Missing share card for ${path}`);
  assert.match(asset.headers.get("content-type"), /^image\/jpeg/);
  await asset.body.cancel();
}

test("serves a canonical URL and share image for the homepage", async () => {
  await checkShareMetadata(page, "/", "home");
});

test("renders the approved professional positioning", () => {
  assert.match(page, /Software engineer and CS student at the University of Toronto\./);
  assert.doesNotMatch(
    page,
    /3\.54|dean(?:'|’)s list|welcome to my portfolio|over a year of programming experience|\baspiring\b/i,
  );
  assert.match(page, /https:\/\/www\.linkedin\.com\/in\/sahilrr\//);
  assert.doesNotMatch(page, /linkedin\.com\/in\/sahilregonda/);
});

test("renders four experience entries in reverse chronological order", () => {
  const companies = [
    "Seagulls Labs",
    "Applied Optimal Inc.",
    "Inclusifai",
    "PashMotors",
  ];
  const section = page.slice(page.indexOf('id="experience"'));
  const positions = companies.map((company) => section.indexOf(company));

  positions.forEach((position, index) => {
    assert.notEqual(position, -1, `${companies[index]} is missing`);
  });
  assert.deepEqual([...positions].sort((a, b) => a - b), positions);
  assert.doesNotMatch(page, /Ontario Inc|pull requests|—/);
  assert.doesNotMatch(page, /estimated\s+\d+%|\(\d+\s+mos\)/i);
});

test("renders earlier projects and their links", () => {
  [
    "AccessiGo",
    "SEC Document Copilot",
    "SkillSnapAI",
    "Pathfinder Mastery",
    "Trial of the Knight",
    "Dungeon Runner",
  ].forEach((project) => {
    assert.match(page, new RegExp(project), `${project} is missing`);
  });
  assert.match(page, /https:\/\/github\.com\/Shmy1234\/SkillSnapAI/);
  assert.match(page, /https:\/\/skill-snap-ai-theta\.vercel\.app\//);
  assert.match(page, /https:\/\/github\.com\/Shmy1234\/Pathfinder-Mastery/);
  assert.match(page, /https:\/\/pathfinder-mastery\.vercel\.app\//);
  assert.doesNotMatch(page, /pathfinding-algorithms-olive|runner-dungeon-2\.vercel\.app/i);
  assert.doesNotMatch(page, /98%|under two seconds|222.*passing backend tests/i);
});

test("renders direct contact actions without a message form", () => {
  assert.doesNotMatch(page, /<form\b|Message Sent/i);
  assert.match(page, /mailto:sahil\.regonda@mail\.utoronto\.ca/);
  assert.match(page, /https:\/\/www\.linkedin\.com\/in\/sahilrr\//);
  assert.match(page, /https:\/\/github\.com\/Shmy1234/);
});

const projectIds = [
  "onboard",
  "forkcache",
  "axiom",
  "dropqueue",
  "fleetsim",
  "vitalshift",
  "breakpoint",
  "rota",
  "sensorlake",
  "cataloglift",
  "chronos",
  "chipforge",
  "sec-document-copilot",
];

const contentDir = new URL("../content/projects/", import.meta.url);
const destinations = Object.fromEntries(
  await Promise.all(
    projectIds.map(async (id) => {
      const project = JSON.parse(await readFile(new URL(`${id}.json`, contentDir), "utf8"));
      return [id, project.links.demo ?? project.links.repo];
    }),
  ),
);

test("links every project tile straight to its live site or repository", () => {
  const section = page.slice(page.indexOf('id="work"'), page.indexOf('id="experience"'));
  projectIds.forEach((id) => {
    assert.ok(section.includes(`href="${destinations[id]}"`), `${id} should link to ${destinations[id]}`);
    assert.doesNotMatch(page, new RegExp(`href="/(projects/)?${id}"`), `${id} still links to an internal page`);
  });
  ["AI / ML", "Systems", "Product", "Hardware"].forEach((area) => {
    assert.match(section, new RegExp(area), `${area} label is missing`);
  });
});

test("gives every project a video slot that shows the clip coming state", () => {
  const section = page.slice(page.indexOf('id="work"'), page.indexOf('id="experience"'));
  const placeholders = section.match(/Clip coming/g) ?? [];
  assert.ok(placeholders.length >= projectIds.length, "Each project needs a clip placeholder");
});

test("orders the orbit with the four selected projects first", () => {
  const section = page.slice(page.indexOf('id="work"'), page.indexOf('id="experience"'));
  const positions = ["sensorlake", "forkcache", "onboard", "chronos"].map((id) => {
    const position = section.indexOf(`href="${destinations[id]}"`);
    assert.notEqual(position, -1, `Missing selected project ${id}`);
    return position;
  });
  assert.deepEqual([...positions].sort((a, b) => a - b), positions);
  assert.match(section, /Projects in orbit/);
  assert.match(section, /Arrow keys step one project/);
});

test("renders the about section with contributions and a music box that waits for the visitor", () => {
  const about = page.slice(page.indexOf('id="about"'), page.indexOf('id="earlier"'));
  assert.match(about, /University of Toronto/);
  assert.match(about, /May 2028/);
  assert.match(about, /data-contributions="(live|fallback)"/);
  assert.match(about, /https:\/\/github\.com\/Shmy1234/);
  assert.match(about, /Play music box/);
  assert.doesNotMatch(page, /<audio|autoplay/i);
});

test("ships one fixed dark palette", async () => {
  assert.match(page, /name="color-scheme" content="dark"/);
  const sheets = [...page.matchAll(/href="(\/_next\/static\/css\/[^"]+\.css)"/g)].map((match) => match[1]);
  assert.ok(sheets.length > 0, "Missing stylesheet");
  for (const sheet of sheets) {
    const css = await (await fetch(new URL(sheet, portfolioUrl))).text();
    assert.doesNotMatch(css, /prefers-color-scheme/);
  }
});

test("redirects old project pages to the live site or repository", async () => {
  for (const id of projectIds) {
    for (const path of [`/${id}`, `/projects/${id}`]) {
      const res = await fetch(new URL(path, portfolioUrl), { redirect: "manual" });
      assert.equal(res.status, 307, `${path} should redirect`);
      assert.equal(res.headers.get("location"), destinations[id]);
    }
  }
  const missing = await fetch(new URL("/not-a-project", portfolioUrl));
  assert.equal(missing.status, 404);
});
