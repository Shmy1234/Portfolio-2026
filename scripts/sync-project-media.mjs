import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const workspace = path.resolve(process.argv[2] ?? path.join(site, ".."));
const projects = {
  onboard: ["Onboard", "ask-dark.png", "ask-mobile.png"],
  forkcache: ["Forkcache", "dashboard.png", "dashboard-mobile.png"],
  axiom: ["Axiom", "dashboard-dark.png", "dashboard-mobile.png"],
  dropqueue: ["DropQueue", "dashboard-dark.png", "dashboard-mobile.png"],
  fleetsim: ["FleetSim", "dashboard-dark.png", "dashboard-mobile.png"],
  vitalshift: ["VitalShift", "dashboard-dark.png", "dashboard-mobile.png"],
  breakpoint: ["Breakpoint", "report-desktop-dark.png", "report-mobile.png"],
  rota: ["Rota", "schedule-desktop-dark.png", "schedule-mobile-dark.png"],
  sensorlake: ["SensorLake", "overview-dark.png", "overview-mobile.png"],
  cataloglift: ["CatalogLift", "search-compare.png", "catalog-import.png"],
  chronos: ["Chronos", "replay.png", "replay-mobile.png"],
  chipforge: ["ChipForge", "dashboard-desktop-dark.png", "dashboard-mobile.png"],
  "sec-document-copilot": ["SEC-Document-Copilot", "replay-desktop-dark.png", "replay-mobile-light.png"],
};

for (const [id, [repo, ...files]] of Object.entries(projects)) {
  const media = [];
  for (const file of files) {
    const source = path.join(workspace, repo, "docs", "images", file);
    if (!existsSync(source)) {
      process.stderr.write(`Unavailable capture: ${repo}/docs/images/${file}\n`);
      continue;
    }
    const target = path.join(site, "public", "projects", id);
    mkdirSync(target, { recursive: true });
    copyFileSync(source, path.join(target, file));
    media.push(`/projects/${id}/${file}`);
  }
  const contentPath = path.join(site, "content", "projects", `${id}.json`);
  const project = JSON.parse(readFileSync(contentPath, "utf8"));
  project.media = media;
  writeFileSync(contentPath, `${JSON.stringify(project, null, 2)}\n`);
  process.stdout.write(`${id}: ${media.length} captures\n`);
}
