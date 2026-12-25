// GitHub Pages has no SPA fallback, so give every known route its own HTML file.
// Each file preloads the scripts of its page, so the browser doesn't have to discover them late.
import { copyFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const slugs = [...readFileSync("src/data/hub/cheatsheets.ts", "utf8").matchAll(/^    slug: "([^"]+)"/gm)].map((m) => m[1]);
if (slugs.length === 0) throw new Error("No cheatsheet slugs found");
const days = Array.from({ length: 100 }, (_, i) => i + 1);

// route -> page module
const routes = {
  platform: "src/pages/PlatformOSS.tsx",
  qa: "src/pages/QualityEngineering.tsx",
  hub: "src/pages/Hub.tsx",
  "100-days": "src/pages/HundredDaysHub.tsx",
  "100-days/platform": "src/pages/HundredDays.tsx",
  "100-days/qa": "src/pages/HundredDaysQA.tsx",
  "100-days-qa": "src/pages/HundredDaysQA.tsx",
  ...Object.fromEntries(slugs.map((s) => [`hub/cheatsheets/${s}`, "src/pages/CheatSheetDetail.tsx"])),
  ...Object.fromEntries(
    days.flatMap((d) => [
      [`100-days/day/${d}`, `src/pages/hundred-days/Day${d}.tsx`],
      [`100-days/qa/day/${d}`, "src/components/hundred-days/QaLessonPage.tsx"],
      [`100-days-qa/day/${d}`, "src/pages/HundredDaysQA.tsx"],
    ]),
  ),
};

const manifest = JSON.parse(readFileSync("dist/.vite/manifest.json", "utf8"));
rmSync("dist/.vite", { recursive: true });

function pageFiles(key, found = new Set()) {
  const chunk = manifest[key];
  if (!chunk) throw new Error(`${key} is not in the build`);
  if (!chunk.isEntry && !found.has(chunk.file)) {
    found.add(chunk.file);
    chunk.imports?.forEach((k) => pageFiles(k, found));
  }
  return found;
}

const template = readFileSync("dist/index.html", "utf8");
function pageHtml(key) {
  const links = [...pageFiles(key)].map((f) => `  <link rel="modulepreload" crossorigin href="/${f}">\n`).join("");
  return template.replace("</head>", `${links}</head>`);
}

copyFileSync("dist/index.html", "dist/404.html");
writeFileSync("dist/index.html", pageHtml("src/pages/Index.tsx"));
for (const [route, key] of Object.entries(routes)) {
  const html = pageHtml(key);
  mkdirSync(`dist/${route}`, { recursive: true });
  writeFileSync(`dist/${route}/index.html`, html);
  // Serves the route without a redirect to a trailing slash.
  writeFileSync(`dist/${route}.html`, html);
}
console.log(`Wrote ${Object.keys(routes).length} routes and 404.html`);
