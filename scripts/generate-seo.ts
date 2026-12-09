import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { robotsText, sitemapXml } from "../src/lib/site";

// Build-time only: discover public content pages, not API handlers or layouts.
export function generateSeoFiles() {
  const routes = readdirSync("src/routes")
    .filter((name) => name.endsWith(".tsx") && !name.startsWith("_") && !name.startsWith("$"))
    .map((name) => name === "index.tsx" ? "/" : `/${name.slice(0, -4)}`)
    .sort();
  writeFileSync("public/sitemap.xml", sitemapXml(routes));
  writeFileSync("public/robots.txt", robotsText(readFileSync("public/robots.txt", "utf8")));
}