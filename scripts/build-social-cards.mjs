import { mkdir, readdir, readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);
const { chromium } = require(process.argv[2] ?? "playwright");
const publicDir = new URL("../public/", import.meta.url);
const contentDir = new URL("../content/projects/", import.meta.url);
const outputDir = new URL("social/", publicDir);
const escape = (text) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

async function writeCard(page, { id, title, subtitle, cover }) {
  const image = cover ? await readFile(new URL(cover.slice(1), publicDir)) : null;

  await page.setContent(`<!doctype html>
    <html lang="en">
      <meta charset="utf-8">
      <title>${escape(title)}</title>
      <style>
        * { box-sizing: border-box; }
        body { margin: 0; color: #f3f5fa; background: #0b0e14; font: 24px/1.45 system-ui, sans-serif; }
        main { display: flex; align-items: center; height: 100vh; padding: 48px 40px 48px 62px; gap: 40px; }
        section { width: ${image ? "410px" : "800px"}; flex-shrink: 0; }
        h1 { margin: 16px 0; font: 62px/1.02 Georgia, serif; letter-spacing: -2px; }
        p { margin: 0; color: #b8c1cf; }
        .byline { color: #a9b7ff; font-size: 19px; }
        figure { height: 490px; margin: 0; overflow: hidden; border: 1px solid #566179; border-radius: 10px; }
        img { display: block; width: 100%; }
      </style>
      <main>
        <section>
          <p class="byline">${id === "home" ? "sahilregonda.com" : "Case study by Sahil Regonda"}</p>
          <h1>${escape(title)}</h1>
          <p>${escape(subtitle)}</p>
        </section>
        ${image ? `<figure><img alt="" src="data:image/png;base64,${image.toString("base64")}"></figure>` : ""}
      </main>
    </html>`);
  await page.screenshot({ path: fileURLToPath(new URL(`${id}.jpg`, outputDir)), quality: 92 });
}

await mkdir(outputDir, { recursive: true });
const files = await readdir(contentDir);
const projects = await Promise.all(files.filter((file) => file.endsWith(".json")).map(async (file) =>
  JSON.parse(await readFile(new URL(file, contentDir), "utf8")),
));

const browser = await chromium.launch({ channel: "chrome" });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await writeCard(page, {
    id: "home",
    title: "Sahil Regonda",
    subtitle: "Software engineer and computer science student at the University of Toronto.",
    cover: projects.find((project) => project.id === "sensorlake").media[0],
  });
  for (const project of projects) {
    await writeCard(page, {
      id: project.id,
      title: project.title,
      subtitle: project.tagline,
      cover: project.media[0],
    });
  }
} finally {
  await browser.close();
}
