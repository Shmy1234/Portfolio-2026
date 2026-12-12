import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "content", "projects");
const files = readdirSync(dir).filter((name) => name.endsWith(".json"));

const expectedIds = [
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
const areas = ["ai-ml", "systems", "product", "hardware"];
const kinds = ["measured", "simulated", "modeled", "estimated"];
const statuses = ["planned", "in-progress", "base-version", "working-app"];
const nonEmpty = (value) => typeof value === "string" && value.trim().length > 0;

test("there is one project file for each of the 13 projects", () => {
  assert.deepEqual(
    files.map((name) => name.replace(/\.json$/, "")).sort(),
    [...expectedIds].sort(),
  );
});

for (const file of files) {
  test(`${file} parses and has the required fields`, () => {
    const project = JSON.parse(readFileSync(path.join(dir, file), "utf8"));
    assert.equal(project.id, file.replace(/\.json$/, ""));
    for (const key of ["title", "tagline", "problem", "statusNote", "architecture"]) {
      assert.ok(nonEmpty(project[key]), `${key} must be a non-empty string`);
    }
    assert.ok(areas.includes(project.area), `area must be one of ${areas}`);
    assert.match(project.accent, /^#[0-9A-Fa-f]{6}$/);
    assert.ok(statuses.includes(project.status), `status must be one of ${statuses}`);
    assert.ok(Array.isArray(project.stack) && project.stack.length > 0 && project.stack.every(nonEmpty));
    assert.ok(Array.isArray(project.highlights) && project.highlights.length === 3 && project.highlights.every(nonEmpty));
    assert.ok(Array.isArray(project.media));
    for (const image of project.media) {
      assert.match(image, new RegExp(`^/projects/${project.id}/[a-z0-9-]+\\.png$`));
      assert.ok(existsSync(path.join(dir, "..", "..", "public", image)), `Missing screenshot ${image}`);
      assert.ok(nonEmpty(project.captions[path.basename(image)]), `Missing caption for ${image}`);
    }
    const { prerequisites, commands, outcome } = project.reproduction;
    assert.ok(nonEmpty(prerequisites) && nonEmpty(outcome));
    assert.ok(Array.isArray(commands) && commands.length > 0 && commands.every(nonEmpty));
    assert.ok(Array.isArray(project.results));
    for (const result of project.results) {
      assert.ok(nonEmpty(result.label) && nonEmpty(result.value) && nonEmpty(result.source));
      assert.match(result.source, /^[a-zA-Z0-9_./-]+\.md$/);
      assert.ok(kinds.includes(result.kind), `result kind must be one of ${kinds}`);
    }
    assert.ok("clip" in project, "clip must be present, null until a clip exists");
    if (project.clip !== null) {
      assert.match(project.clip, new RegExp(`^(https://\S+|/projects/${project.id}/[a-z0-9-]+\.(mp4|webm))$`));
      if (project.clip.startsWith("/")) {
        assert.ok(existsSync(path.join(dir, "..", "..", "public", project.clip)), `Missing clip ${project.clip}`);
      }
    }
    assert.deepEqual(Object.keys(project.links).sort(), ["demo", "paper", "repo", "video"]);
    assert.equal(project.links.repo, `https://github.com/Shmy1234/${project.links.repo.split("/").pop()}`);
    for (const key of ["demo", "video", "paper"]) {
      const value = project.links[key];
      assert.ok(value === null || /^https:\/\//.test(value), `links.${key} must be null or an https URL`);
    }
  });
}
