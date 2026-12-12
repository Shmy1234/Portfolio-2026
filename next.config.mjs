import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const contentDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "content", "projects");

const projectRedirects = readdirSync(contentDir)
  .filter((name) => name.endsWith(".json"))
  .map((name) => JSON.parse(readFileSync(path.join(contentDir, name), "utf8")))
  .flatMap((project) => {
    const destination = project.links.demo ?? project.links.repo;
    return [`/${project.id}`, `/projects/${project.id}`].map((source) => ({
      source,
      destination,
      permanent: false,
    }));
  });

const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return projectRedirects;
  },
};

export default nextConfig;
