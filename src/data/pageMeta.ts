import { cheatsheets } from "./hub/cheatsheets";
import { aiPhases } from "./hundredDaysAiData";
import { emPhases } from "./hundredDaysEmData";
import { fdePhases } from "./hundredDaysFdeData";
import { phases } from "./hundredDaysData";
import { qaPhases } from "./hundredDaysQaData";

/** `image` is shown when the page is shared. Created by scripts/make-share-images.mjs. */
export type PageMeta = { title: string; description: string; image: string };

const NAME = "Moataz Eldebsy";

/** Title and description of every public page, by path. Also the source of the sitemap. */
export const pageMeta: Record<string, PageMeta> = {
  "/": {
    title: `${NAME} — Engineering Manager | Platform · DevEx · QA · SRE`,
    description:
      "Moataz Eldebsy — Engineering Manager specializing in Platform Engineering, Developer Experience, Quality Engineering, and SRE. Based in Berlin.",
    image: "/og-image.png",
  },
  "/platform": {
    title: `Open-Source Internal Developer Platform Template | ${NAME}`,
    description:
      "A production-ready Internal Developer Platform template: Backstage, golden paths, 60 scaffold templates, AI/ML platform and observability, on Kind or AWS EKS.",
    image: "/og/platform.png",
  },
  "/qa": {
    title: `Quality Engineering | ${NAME}`,
    description:
      "Shift-left testing, contract-driven confidence, AI-assisted automation and mobile-first quality, wired into golden paths so teams ship faster.",
    image: "/og/qa.png",
  },
  "/speaking": {
    title: `Speaking: Talks & Workshops | ${NAME}`,
    description:
      "Conference talks and hands-on workshops on AI in testing, contract testing, mobile DevOps and CI/CD. Topics, recordings, bio and photos for organisers.",
    image: "/og/speaking.png",
  },
  "/work-with-me": {
    title: `Work with Me: Mentoring & Consultation | ${NAME}`,
    description:
      "1:1 mentoring for engineers and new managers, and consultation for teams on developer platforms, CI/CD, test strategy and AI tools.",
    image: "/og/work-with-me.png",
  },
  "/hub": {
    title: `Platform Engineering Hub: Cheat Sheets, Tools & Events | ${NAME}`,
    description:
      "A curated reference for platform engineers: cheat sheets you can copy, events worth attending, tools worth knowing and the best learning resources.",
    image: "/og/hub.png",
  },
  "/100-days": {
    title: `100 Days Learning Journeys | ${NAME}`,
    description: "Free 100-day curricula: Platform Engineering & DevEx, Quality Engineering & Test Automation, AI Engineering, Forward Deployed Engineering, and Engineering Management.",
    image: "/og/100-days.png",
  },
  "/100-days/platform": {
    title: `100 Days of Platform Engineering & DevEx | ${NAME}`,
    description:
      "A free, hands-on 100-day curriculum to master Platform Engineering and Developer Experience, from foundations to advanced patterns.",
    image: "/og/100-days-platform.png",
  },
  "/100-days/qa": {
    title: `100 Days of Quality Engineering & Test Automation | ${NAME}`,
    description:
      "A free 100-day curriculum for Quality Engineering: test strategy, automation, API & contract testing, mobile, performance, security, AI in testing and quality leadership.",
    image: "/og/100-days-qa.png",
  },
  "/100-days/ai": {
    title: `100 Days of AI Engineering | ${NAME}`,
    description:
      "A free course on building reliable software with AI models: prompts, RAG, tools and MCP, agents, evals, security and production.",
    image: "/og/100-days-ai.png",
  },
  "/100-days/fde": {
    title: `100 Days of Forward Deployed Engineering | ${NAME}`,
    description:
      "A free course for forward deployed engineers (FDE): discovery, scoping, integrations, AI deployments, security, adoption and product feedback.",
    image: "/og/100-days-fde.png",
  },
  "/100-days/em": {
    title: `100 Days of Engineering Management | ${NAME}`,
    description:
      "A free course for new and future engineering managers: 1:1s, feedback, growth, hiring, delivery, technical leadership and change.",
    image: "/og/100-days-em.png",
  },
};

for (const { slug, title, description } of cheatsheets) {
  pageMeta[`/hub/cheatsheets/${slug}`] = { title: `${title} Cheat Sheet | ${NAME}`, description, image: "/og/hub.png" };
}
for (const { day, title, description } of phases.flatMap((p) => p.days)) {
  pageMeta[`/100-days/day/${day}`] = { title: `Day ${day}: ${title} | 100 Days of Platform Engineering`, description, image: "/og/100-days-platform.png" };
}
for (const { day, title, description } of qaPhases.flatMap((p) => p.days)) {
  pageMeta[`/100-days/qa/day/${day}`] = { title: `Day ${day}: ${title} | 100 Days of Quality Engineering`, description, image: "/og/100-days-qa.png" };
}
for (const { day, title, description } of aiPhases.flatMap((p) => p.days)) {
  pageMeta[`/100-days/ai/day/${day}`] = { title: `Day ${day}: ${title} | 100 Days of AI Engineering`, description, image: "/og/100-days-ai.png" };
}
for (const { day, title, description } of fdePhases.flatMap((p) => p.days)) {
  pageMeta[`/100-days/fde/day/${day}`] = { title: `Day ${day}: ${title} | 100 Days of Forward Deployed Engineering`, description, image: "/og/100-days-fde.png" };
}
for (const { day, title, description } of emPhases.flatMap((p) => p.days)) {
  pageMeta[`/100-days/em/day/${day}`] = { title: `Day ${day}: ${title} | 100 Days of Engineering Management`, description, image: "/og/100-days-em.png" };
}

export const notFoundMeta: PageMeta = {
  title: `Page not found | ${NAME}`,
  description: "This page doesn't exist.",
  image: "/og-image.png",
};
