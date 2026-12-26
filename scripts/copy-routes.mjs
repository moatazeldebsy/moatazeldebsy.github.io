// GitHub Pages has no SPA fallback, so give every known route its own HTML file.
// Each file has its own title and sharing tags, and preloads the scripts of its page.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createServer } from "vite";

const SITE = "https://moatazeldebsy.github.io";

// Only used to read the TypeScript data.
const vite = await createServer({
  server: { middlewareMode: true, hmr: false, ws: false },
  optimizeDeps: { noDiscovery: true },
  appType: "custom",
  logLevel: "error",
});
const { pageMeta, notFoundMeta } = await vite.ssrLoadModule("/src/data/pageMeta.ts");
await vite.close();

const slugs = [...readFileSync("src/data/hub/cheatsheets.ts", "utf8").matchAll(/^    slug: "([^"]+)"/gm)].map((m) => m[1]);
if (slugs.length === 0) throw new Error("No cheatsheet slugs found");
const days = Array.from({ length: 100 }, (_, i) => i + 1);

// route -> page module
const routes = {
  platform: "src/pages/PlatformOSS.tsx",
  qa: "src/pages/QualityEngineering.tsx",
  speaking: "src/pages/Speaking.tsx",
  "work-with-me": "src/pages/WorkWithMe.tsx",
  hub: "src/pages/Hub.tsx",
  "100-days": "src/pages/HundredDaysHub.tsx",
  "100-days/platform": "src/pages/HundredDays.tsx",
  "100-days/qa": "src/pages/HundredDaysQA.tsx",
  "100-days/ai": "src/pages/HundredDaysAI.tsx",
  "100-days/fde": "src/pages/HundredDaysFDE.tsx",
  "100-days/em": "src/pages/HundredDaysEM.tsx",
  "100-days-qa": "src/pages/HundredDaysQA.tsx",
  ...Object.fromEntries(slugs.map((s) => [`hub/cheatsheets/${s}`, "src/pages/CheatSheetDetail.tsx"])),
  // Tracks that are still being written: only the days that already have a lesson.
  ...Object.fromEntries(
    Object.entries({ ai: "AiLessonPage", fde: "FdeLessonPage", em: "EmLessonPage" }).flatMap(([track, page]) =>
      Object.keys(pageMeta)
        .filter((path) => path.startsWith(`/100-days/${track}/day/`))
        .map((path) => [path.slice(1), `src/components/hundred-days/${page}.tsx`]),
    ),
  ),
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
const escape = (text) => text.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function replaceOnce(html, pattern, value) {
  if (html.match(new RegExp(pattern, "g"))?.length !== 1) throw new Error(`Expected exactly one ${pattern} in index.html`);
  return html.replace(pattern, () => value);
}

function pageHtml({ title, description, image }, headTags) {
  if (!existsSync(`dist${image}`)) throw new Error(`${image} does not exist`);
  let html = replaceOnce(template, /<title>[^<]*<\/title>/, `<title>${escape(title)}</title>`);
  for (const [attr, name, value] of [
    ["name", "description", description],
    ["property", "og:title", title],
    ["name", "twitter:title", title],
    ["property", "og:description", description],
    ["name", "twitter:description", description],
    ["property", "og:image", SITE + image],
    ["name", "twitter:image", SITE + image],
  ]) {
    html = replaceOnce(html, new RegExp(`<meta ${attr}="${name}"[^>]*>`), `<meta ${attr}="${name}" content="${escape(value)}">`);
  }
  return replaceOnce(html, /<\/head>/, `${headTags.map((tag) => `  ${tag}\n`).join("")}</head>`);
}

function routeHtml(key, path) {
  const meta = pageMeta[path];
  if (!meta) throw new Error(`${path} is missing in src/data/pageMeta.ts`);
  return pageHtml(meta, [
    `<link rel="canonical" href="${SITE}${path}">`,
    `<meta property="og:url" content="${SITE}${path}">`,
    ...[...pageFiles(key)].map((f) => `<link rel="modulepreload" crossorigin href="/${f}">`),
    ...(path === "/" ? [`<script type="application/ld+json">${JSON.stringify(person)}</script>`] : []),
  ]);
}

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Moataz Eldebsy",
  alternateName: "Moataz Nabil",
  jobTitle: "Engineering Manager",
  url: `${SITE}/`,
  sameAs: [
    "https://www.linkedin.com/in/moataz-nabil/",
    "https://github.com/moatazeldebsy",
    "https://dev.to/moataznabil",
    "https://moatazeldebsy.medium.com/",
  ],
};

writeFileSync("dist/404.html", pageHtml(notFoundMeta, ['<meta name="robots" content="noindex">']));
writeFileSync("dist/index.html", routeHtml("src/pages/Index.tsx", "/"));
for (const [route, key] of Object.entries(routes)) {
  // The old /100-days-qa addresses redirect to the current page.
  const html = routeHtml(key, route.startsWith("100-days-qa") ? "/100-days/qa" : `/${route}`);
  mkdirSync(`dist/${route}`, { recursive: true });
  writeFileSync(`dist/${route}/index.html`, html);
  // Serves the route without a redirect to a trailing slash.
  writeFileSync(`dist/${route}.html`, html);
}

const urls = Object.keys(pageMeta).map((path) => `  <url><loc>${SITE}${path}</loc></url>\n`);
writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("")}</urlset>\n`,
);
console.log(`Wrote ${Object.keys(routes).length} routes, 404.html and a sitemap with ${urls.length} pages`);
