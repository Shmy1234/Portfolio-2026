import assert from "node:assert/strict";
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

test("lists all 13 projects with working area filters", () => {
  const section = page.slice(page.indexOf('id="builds"'));
  projectIds.forEach((id) => {
    assert.match(section, new RegExp(`href="/${id}"`), `${id} link is missing`);
  });
  ["AI / ML", "Systems", "Product", "Hardware"].forEach((area) => {
    assert.match(section, new RegExp(area), `${area} group is missing`);
  });
});

test("features the four selected case studies before the full project list", () => {
  const selected = page.slice(page.indexOf('id="work"'), page.indexOf('id="experience"'));
  const positions = ["sensorlake", "forkcache", "onboard", "chronos"].map((id) => {
    const position = selected.indexOf(`href="/${id}"`);
    assert.notEqual(position, -1, `Missing selected project ${id}`);
    return position;
  });
  assert.deepEqual([...positions].sort((a, b) => a - b), positions);
});

test("serves a generated page for every project and 404 for unknown ids", async () => {
  for (const id of projectIds) {
    const res = await fetch(new URL(`/${id}`, portfolioUrl));
    assert.equal(res.status, 200, `/${id} should respond 200`);
    const html = await res.text();
    assert.match(html, /https:\/\/github\.com\/Shmy1234\//);
    assert.match(html, /Status and limits/);
    assert.match(html, /href="\/#projects"/);
    const imagePaths = [...new Set(
      [...html.matchAll(/src="([^"]+)"/g)]
        .map((match) => new URL(match[1].replaceAll("&amp;", "&"), portfolioUrl))
        .filter((url) => url.pathname === "/_next/image")
        .map((url) => url.searchParams.get("url")),
    )];
    assert.ok(imagePaths.length > 0, `Missing rendered screenshots for ${id}`);
    for (const imagePath of imagePaths) {
      const image = await fetch(new URL(imagePath, portfolioUrl));
      assert.equal(image.status, 200, `Missing screenshot ${imagePath}`);
      assert.match(image.headers.get("content-type"), /^image\/png/);
      await image.body.cancel();
    }
    await checkShareMetadata(html, `/${id}`, id);
  }
  const missing = await fetch(new URL("/not-a-project", portfolioUrl));
  assert.equal(missing.status, 404);
});
