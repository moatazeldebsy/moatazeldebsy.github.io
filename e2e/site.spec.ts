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
  ["/", "Moataz"],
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

test("a link to a section opens at that section", async ({ page }) => {
  await page.goto("/#experience");
  await expect(page.locator("#experience")).toBeInViewport();
});

test("an unknown address shows the not-found page", async ({ page }) => {
  await page.goto("/no-such-page");
  await expect(page.getByText("Page not found")).toBeVisible();
});
