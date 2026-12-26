// Creates the browser tab icon (PNG) and the images shown when a page is shared.
// Run by hand after changing a text below: node scripts/make-share-images.mjs
import { mkdirSync, readFileSync } from "node:fs";
import { chromium } from "@playwright/test";

const base64 = (file) => readFileSync(file).toString("base64");
const font = base64("public/fonts/inter-latin.woff2");
const portrait = base64("src/assets/moataz-avatar.webp");
const icon = readFileSync("public/favicon.svg", "utf8");

const cards = [
  {
    file: "public/og-image.png",
    eyebrow: "Engineering Manager · Berlin, open to remote",
    title: "Moataz Eldebsy",
    text: "I lead platform and quality engineering teams that help developers ship faster, with fewer defects.",
    note: "Open to Engineering Manager, Head of Platform and Head\u00a0of\u00a0Quality\u00a0Engineering roles",
  },
  {
    file: "public/og/platform.png",
    eyebrow: "Open source",
    title: "Internal Developer Platform template",
    text: "Backstage, golden paths, 60 templates and observability, on Kind or AWS EKS.",
  },
  {
    file: "public/og/qa.png",
    eyebrow: "Quality engineering",
    title: "Quality, built into the golden path",
    text: "Shift-left testing, contract testing, AI-assisted automation and mobile quality.",
  },
  {
    file: "public/og/speaking.png",
    eyebrow: "Speaking",
    title: "Talks and workshops",
    text: "AI in testing, contract testing, mobile DevOps and CI/CD.",
  },
  {
    file: "public/og/work-with-me.png",
    eyebrow: "Work with me",
    title: "Practical help with platform and quality",
    text: "1:1 mentoring for engineers and new managers, and consultation for teams.",
  },
  {
    file: "public/og/hub.png",
    eyebrow: "Free resources",
    title: "Platform Engineering Hub",
    text: "Cheat sheets, tools, events and learning resources for platform engineers.",
  },
  {
    file: "public/og/100-days.png",
    eyebrow: "Free curricula",
    title: "100 Days Learning Journeys",
    text: "Platform, Quality, AI and Forward Deployed Engineering, and Engineering Management.",
  },
  {
    file: "public/og/100-days-platform.png",
    eyebrow: "Free 100-day curriculum",
    title: "100 Days of Platform Engineering & DevEx",
    text: "One hands-on lesson a day, from foundations to advanced patterns.",
  },
  {
    file: "public/og/100-days-qa.png",
    eyebrow: "Free 100-day curriculum",
    title: "100 Days of Quality Engineering & Test Automation",
    text: "Test strategy, automation, contract testing, performance, security and AI in testing.",
  },
  {
    file: "public/og/100-days-ai.png",
    eyebrow: "Free 100-day curriculum",
    title: "100 Days of AI Engineering",
    text: "Prompts, RAG, tools and MCP, agents, evals, security and production.",
  },
  {
    file: "public/og/100-days-fde.png",
    eyebrow: "Free 100-day curriculum",
    title: "100 Days of Forward Deployed Engineering",
    text: "Discovery, scoping, integrations, AI deployments, security and adoption.",
  },
  {
    file: "public/og/100-days-em.png",
    eyebrow: "Free 100-day curriculum",
    title: "100 Days of Engineering Management",
    text: "1:1s, feedback, growth, hiring, delivery, technical leadership and change.",
  },
];

const escape = (text) => text.replace(/&/g, "&amp;");

const html = ({ eyebrow, title, text, note }) => `<!doctype html><style>
  @font-face { font-family: Inter; font-weight: 100 900; src: url(data:font/woff2;base64,${font}); }
  * { box-sizing: border-box; margin: 0; }
  body { width: 1200px; height: 630px; position: relative; font-family: Inter; color: #f5f3ef; background: #0c0e13
    linear-gradient(#ffffff0a 1px, transparent 1px) 0 0 / 64px 64px; }
  body::before { content: ""; position: absolute; inset: 0; background: linear-gradient(90deg, #ffffff0a 1px, transparent 1px) 0 0 / 64px 64px; }
  .logo { position: absolute; left: 72px; top: 60px; height: 40px; }
  main { position: absolute; left: 72px; top: 120px; width: 700px; height: 450px; display: flex; flex-direction: column; justify-content: center; }
  .eyebrow { font-size: 20px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: #e79723; margin-bottom: 18px; }
  h1 { font-size: ${title.length > 36 ? 52 : 62}px; line-height: 1.1; letter-spacing: -.025em; text-wrap: balance; margin-bottom: 22px; }
  .text { font-size: 28px; line-height: 1.4; color: #b4b9c4; text-wrap: pretty; }
  .note { margin-top: 24px; font-size: 21px; line-height: 1.4; font-weight: 500; color: #4ade80; }
  img { position: absolute; right: 72px; top: 185px; width: 320px; height: 320px; border-radius: 50%; border: 5px solid #e79723; }
  .name { position: absolute; right: 72px; top: 60px; font-size: 22px; line-height: 40px; color: #b4b9c4; }
</style>
<svg class="logo" viewBox="0 0 62 32" fill="none" stroke="#f5f3ef" stroke-width="5">
  <path d="M1 30V2h5.5l8 12 8-12H28v28h-5V11l-8.5 12.5L6 11v19z" fill="#f5f3ef" stroke="none"/><path d="M53 4.5H38.5v23H53"/>
  <path d="M41 16h13" stroke="#e79723" stroke-width="4"/><circle cx="56.5" cy="16" r="4.5" fill="#e79723" stroke="none"/>
</svg>
<div class="name">moatazeldebsy.github.io</div>
<main><p class="eyebrow">${escape(eyebrow)}</p><h1>${escape(title)}</h1><p class="text">${escape(text)}</p>${note ? `<p class="note">${escape(note)}</p>` : ""}</main>
<img src="data:image/webp;base64,${portrait}">`;

mkdirSync("public/og", { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const card of cards) {
  await page.setContent(html(card));
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: card.file });
}
await page.setViewportSize({ width: 512, height: 512 });
await page.setContent(`<style>body{margin:0}svg{display:block;width:512px}</style>${icon}`);
await page.screenshot({ path: "public/favicon.png", omitBackground: true });
await browser.close();
