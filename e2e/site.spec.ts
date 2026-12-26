import { expect, test } from "@playwright/test";

const repo = {
  id: 1,
  // Long enough to push a card wider than a phone if the layout allows it.
  name: "example-repository-with-a-very-long-name-that-does-not-fit",
  description: "An example",
  html_url: "https://github.com/moatazeldebsy/example-repo",
  stargazers_count: 1,
  forks_count: 0,
  language: "TypeScript",
  topics: [],
  fork: false,
};

// No test depends on another website: GitHub is faked and everything else is blocked.
test.beforeEach(async ({ page }) => {
  await page.route(
    (url) => url.hostname !== "localhost",
    (route) =>
      route.request().url().includes("api.github.com/users/") ? route.fulfill({ json: [repo] }) : route.abort(),
  );
});

const pages: [path: string, heading: string][] = [
  ["/", "I help developers ship faster"],
  ["/platform", "Internal Developer Platform template"],
  ["/qa", "Quality engineered"],
  ["/hub", "Platform Engineering Hub"],
  ["/hub/cheatsheets/kubectl", "kubectl Essentials"],
  ["/100-days", "100 Days"],
  ["/100-days/platform", "100 Days of"],
  ["/100-days/qa", "100 Days of"],
  ["/100-days/day/1", "What is Platform Engineering?"],
  ["/100-days/qa/day/1", "What is Quality Engineering?"],
];

for (const [path, heading] of pages) {
  test(`${path} loads without errors and fits every screen`, async ({ page }) => {
    const problems: string[] = [];
    page.on("pageerror", (error) => problems.push(error.message));
    await page.exposeFunction("reportBlocked", (what: string) => problems.push(`Blocked by the security policy: ${what}`));
    await page.addInitScript(() => {
      document.addEventListener("securitypolicyviolation", (e) =>
        (window as unknown as { reportBlocked: (what: string) => void }).reportBlocked(`${e.violatedDirective} ${e.blockedURI}`),
      );
    });

    await page.goto(path);
    await page.waitForLoadState("networkidle");
    await expect(page.getByRole("heading", { level: 1 })).toContainText(heading);
    await expect(page.getByRole("navigation").first()).toBeVisible();

    for (const width of [320, 375, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      const extra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(extra, `too wide for a ${width}px screen`).toBeLessThanOrEqual(0);
    }
    expect(problems).toEqual([]);
  });
}

test("projects still show when GitHub refuses requests", async ({ page }) => {
  await page.route("https://api.github.com/**", (route) => route.fulfill({ status: 403, json: { message: "rate limit" } }));
  await page.route("**/repos.json", (route) => route.fulfill({ json: [{ ...repo, name: "saved-repo" }] }));
  await page.goto("/");
  await expect(page.locator("#projects").getByText("saved-repo")).toBeVisible();
});

test("each main page has its own sharing image", async ({ page, request }) => {
  const images = new Set<string>();
  const paths = ["/", "/platform", "/qa", "/hub", "/100-days", "/100-days/platform", "/100-days/qa"];
  for (const path of paths) {
    await page.goto(path);
    const url = await page.locator('meta[property="og:image"]').getAttribute("content");
    const image = await request.get(new URL(url!).pathname);
    expect(image.headers()["content-type"]).toBe("image/png");
    images.add(url!);
  }
  expect(images.size).toBe(paths.length);
});

test("with reduced motion everything is visible and nothing moves", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("#contact")).toBeAttached();
  for (const section of await page.locator("section").all()) {
    // Tall sections show their parts one by one, so go to the top and then to the bottom.
    // Wait for the browser to draw in between, or it never sees the top part.
    await section.evaluate(async (element) => {
      element.scrollIntoView({ block: "start" });
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      element.scrollIntoView({ block: "end" });
    });
    await expect(section.locator(".opacity-0:not([class*='group-hover']):not([class*='animate-']):not(.max-h-0)")).toHaveCount(0);
  }
  await expect.poll(() => page.evaluate(() => document.getAnimations().filter((a) => a.playState === "running").length)).toBe(0);
  await expect(page.getByRole("heading", { level: 1 })).toHaveCSS("opacity", "1");
});

test("the menu fits the screen and doesn't cover the top of the homepage", async ({ page }) => {
  await page.goto("/");
  for (const width of [320, 768, 1024, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    await expect(page.locator("nav button:visible").last()).toBeInViewport({ ratio: 1 });
    const menu = await page.getByRole("navigation").first().boundingBox();
    const text = await page.getByText("Engineering Manager · Berlin, open to remote").boundingBox();
    expect(text!.y, `covered at ${width}px`).toBeGreaterThan(menu!.y + menu!.height);
  }
});

test("each interview question shows its own answer", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#about button")).toHaveCount(4);
  const answer = page.locator("#about [aria-live]");
  const answers = new Set<string>();
  for (const question of await page.locator("#about button").all()) {
    await question.click();
    await expect(question).toHaveAttribute("aria-pressed", "true");
    answers.add(await answer.innerText());
  }
  expect(answers.size).toBe(4);
});

test("every talk shows after Show all, with a picture or its event name", async ({ page }) => {
  await page.goto("/");
  const cards = page.locator("#speaking li a:has(.aspect-video)");
  await expect(cards).toHaveCount(6);
  await page.getByRole("button", { name: "Show all 14 talks" }).click();
  await expect(cards).toHaveCount(14);
  await expect(cards.locator("img")).toHaveCount(13);
});

for (const width of [375, 1280]) {
  test(`every job appears and opens on a ${width}px screen`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/");
    await page.getByRole("link", { name: "View experience" }).click();
    await expect(page.locator("#experience h2")).toBeInViewport();
    for (const company of ["Aviv Group", "Bitrise", "Delivery Hero SE", "Zalando SE", "Integrant, Cequens"]) {
      const job = page.locator("#experience .group:visible").filter({ hasText: company }).first();
      await job.scrollIntoViewIfNeeded();
      await job.getByRole("button", { name: "Details" }).click();
      await expect(job.getByRole("listitem").first()).toBeInViewport();
    }
  });
}

for (const path of ["/100-days/day/42", "/100-days/qa/day/42"]) {
  test(`${path} ends with a note about the author`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByText("Written by Moataz Eldebsy")).toHaveCount(1);
  });
}

test("the platform page keeps its reference material one click away", async ({ page }) => {
  await page.goto("/platform");
  const versions = page.locator("details").filter({ hasText: "Tested versions" });
  await expect(versions.locator(".font-mono").first()).toBeHidden();
  await versions.locator("summary").click();
  await expect(versions.locator(".font-mono").first()).toBeVisible();
  await page.getByRole("button", { name: /^Show all \d+ capabilities/ }).click();
  await expect(page.getByText("Compliance watcher").first()).toBeVisible();
});

test("the tech stack shows the main tools first and the rest on request", async ({ page }) => {
  await page.goto("/");
  const stack = page.locator("#techstack");
  await expect(stack.getByRole("listitem")).toHaveCount(17);
  await stack.getByRole("button", { name: /^Show all \d+ tools$/ }).click();
  await expect(stack.getByText("PostgreSQL")).toBeVisible();
});

test("Contact in the menu leads to the contact section from any page", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/platform");
  await page.getByRole("navigation").first().getByRole("link", { name: "Contact" }).click();
  await expect(page.locator("#contact")).toBeInViewport();
});

test("a link to a section opens at that section", async ({ page }) => {
  await page.goto("/#experience");
  await expect(page.locator("#experience")).toBeInViewport();
});

test("a menu link works again after scrolling away", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/");
  const contact = page.getByRole("navigation").first().getByRole("link", { name: "Contact" });
  await contact.click();
  await expect(page.locator("#contact h2")).toBeInViewport();
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await contact.click();
  await expect(page.locator("#contact h2")).toBeInViewport();
});

test("a section link from another page stays on target while projects load", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.route("https://api.github.com/**", async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 300));
    await route.fulfill({
      json: Array.from({ length: 12 }, (_, id) => ({
        id, name: `repo-${id}`, html_url: "https://github.com", description: "Sample", language: "Go",
        stargazers_count: 1, forks_count: 1, topics: ["go"], fork: false, archived: false, pushed_at: "2026-01-01T00:00:00Z",
      })),
    });
  });
  await page.goto("/platform");
  await page.getByRole("navigation").first().getByRole("link", { name: "Speaking" }).click();
  await expect(page.locator("#projects h3").nth(5)).toBeAttached();
  await expect
    .poll(() => page.locator("#speaking").evaluate((el) => Math.round(el.getBoundingClientRect().top)))
    .toBe(32);
});

test("an unknown address shows the not-found page", async ({ page }) => {
  await page.goto("/no-such-page");
  await expect(page.getByText("Page not found")).toBeVisible();
});
