// GitHub Pages has no SPA fallback, so give every known route its own index.html.
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";

const slugs = [...readFileSync("src/data/hub/cheatsheets.ts", "utf8").matchAll(/^    slug: "([^"]+)"/gm)].map((m) => m[1]);
if (slugs.length === 0) throw new Error("No cheatsheet slugs found");
const days = Array.from({ length: 100 }, (_, i) => i + 1);

const routes = [
  "platform",
  "qa",
  "hub",
  "100-days",
  "100-days/platform",
  "100-days/qa",
  "100-days-qa",
  ...slugs.map((s) => `hub/cheatsheets/${s}`),
  ...days.flatMap((d) => [`100-days/day/${d}`, `100-days/qa/day/${d}`, `100-days-qa/day/${d}`]),
];

for (const route of routes) {
  mkdirSync(`dist/${route}`, { recursive: true });
  copyFileSync("dist/index.html", `dist/${route}/index.html`);
}
copyFileSync("dist/index.html", "dist/404.html");
console.log(`Copied index.html to ${routes.length} routes and 404.html`);
