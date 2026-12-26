import type { QaLesson } from "../hundredDaysQaLessons";

export const phase3Lessons: Record<number, QaLesson> = {
  21: {
    intro: "Selecting the right UI automation tool is a balance of features, speed, and team expertise. Understanding the trade-offs between Playwright, Cypress, and Selenium is the first step to a successful automation strategy.",
    sections: [
      { heading: "Modern Tool Landscape", body: "Playwright and Cypress have largely superseded Selenium for new projects due to their speed and reliability.", points: ["Playwright: Multi-browser, fast, parallel by default", "Cypress: Developer-friendly, runs in-browser, great DX", "Selenium: The classic choice, wide language support"] },
      { heading: "Selection Criteria", body: "Consider your team's language skills, the application's complexity, and your CI/CD requirements.", points: ["Language support (JS/TS vs Java/Python)", "Execution speed and stability", "Community and plugin ecosystem"] },
      { heading: "Avoiding the Hype", body: "The best tool is the one your team will actually use and maintain." },
    ],
    resources: [{ label: "Playwright", url: "https://playwright.dev" }, { label: "Cypress", url: "https://www.cypress.io" }],
    action: "Run a simple 'hello world' test in both Playwright and Cypress to see which fits your workflow better.",
  },
  22: {
    intro: "Playwright is a modern automation library that provides fast, reliable, and capable cross-browser testing. Its built-in features like auto-waiting and the trace viewer simplify complex automation tasks.",
    sections: [
      { heading: "Locators & Actions", body: "Playwright uses resilient locators that wait for elements to be actionable before interacting.", points: ["Role-based locators", "Automatic waiting", "Strict mode for unique matches"] },
      { heading: "The Trace Viewer", body: "Debug failures easily by stepping through a recorded trace of your test execution.", points: ["Action snapshots", "Network logs", "Console output"] },
      { heading: "Fixtures & Setup", body: "Use fixtures to provide tests with everything they need, from browser contexts to authenticated state." },
    ],
    resources: [{ label: "Playwright Docs: Intro", url: "https://playwright.dev/docs/intro" }, { label: "Playwright: Trace Viewer", url: "https://playwright.dev/docs/trace-viewer" }],
    action: "Install Playwright and record a simple login script using 'npx playwright codegen'.",
  },
  23: {
    intro: "Cypress offers an all-in-one testing framework designed specifically for the modern web. Its unique architecture runs inside the browser, providing native access to everything in your application.",
    sections: [
      { heading: "The Cypress Workflow", body: "Cypress provides a visual runner that allows you to see your tests execute in real-time.", points: ["Time travel debugging", "Real-time reloads", "Readable error messages"] },
      { heading: "Intercepting Network Requests", body: "Easily stub and spy on network calls to test edge cases without a real backend.", points: ["cy.intercept()", "Mocking API responses", "Testing loading and error states"] },
      { heading: "Component Testing", body: "Test your UI components in isolation, just like you test your full application journeys." },
    ],
    resources: [{ label: "Cypress Docs", url: "https://docs.cypress.io" }, { label: "Cypress: Network Requests", url: "https://docs.cypress.io/app/guides/network-requests" }],
    action: "Write a Cypress test that uses 'cy.intercept' to simulate a server error.",
  },
  24: {
    intro: "Writing maintainable tests requires moving away from raw scripts toward structured design patterns. Page Objects and the Screenplay pattern help decouple test logic from UI implementation.",
    sections: [
      { heading: "Page Object Model (POM)", body: "Encapsulate page-specific logic in classes to keep tests readable and easy to update when the UI changes.", points: ["Separation of concerns", "Reusable components", "Reduced code duplication"] },
      { heading: "Screenplay Pattern", body: "Focus on 'Actors', 'Tasks', and 'Interactions' to build highly descriptive and composable tests.", points: ["Actors represent users", "Tasks represent high-level goals", "Highly maintainable at scale"] },
      { heading: "When to Use Which", body: "POM is great for small to medium projects; Screenplay shines in large, complex enterprise suites." },
    ],
    resources: [{ label: "Martin Fowler: PageObject", url: "https://martinfowler.com/bliki/PageObject.html" }, { label: "Serenity/JS: Screenplay Pattern", url: "https://serenity-js.org/handbook/design/screenplay-pattern/" }],
    action: "Refactor a simple login test to use the Page Object Model.",
  },
  25: {
    intro: "Brittle selectors are the leading cause of broken UI tests. Using resilient locators focused on user-facing attributes makes your suite more robust to layout changes.",
    sections: [
      { heading: "Prioritize Accessibility Labels", body: "Test like a user: look for buttons by their text or roles, not by their CSS classes or XPaths.", points: ["getByRole, getByText", "getByLabel, getByPlaceholder", "Aligning testing with accessibility"] },
      { heading: "Using Data Attributes", body: "When accessibility labels aren't enough, use dedicated 'data-testid' attributes that are stable and won't change with styles.", points: ["Decoupling tests from design", "Clear intent for developers", "Stable across refactors"] },
      { heading: "Avoiding Implementation Details", body: "Don't depend on DOM structure like 'div > span > input' which breaks easily." },
    ],
    resources: [{ label: "Playwright: Locators", url: "https://playwright.dev/docs/locators" }, { label: "Testing Library: Priority Guide", url: "https://testing-library.com/docs/queries/about/#priority" }],
    action: "Replace three CSS/XPath selectors in your tests with role-based or data-testid locators.",
  },
  26: {
    intro: "Flaky tests erode trust in automation and slow down delivery. Identifying the root causes and implementing a quarantine process is essential for maintaining a healthy suite.",
    sections: [
      { heading: "Root Causes of Flakiness", body: "Most flakiness comes from race conditions, unstable environments, or shared state.", points: ["Missing waits for async events", "Non-deterministic data", "Side effects between tests"] },
      { heading: "The Quarantine Process", body: "Move flaky tests out of the main pipeline immediately until they are fixed to keep CI green and trustworthy.", points: ["Track flakiness rates", "Dedicated time for fixing", "Do not ignore: fix or delete"] },
      { heading: "Retries vs. Fixes", body: "Retries hide problems; use them sparingly while you work on a permanent fix." },
    ],
    resources: [{ label: "Google: Flaky Tests", url: "https://testing.googleblog.com/2016/05/flaky-tests-at-google-and-how-we.html" }],
    action: "Identify the top three flakiest tests in your suite and move them to a 'quarantine' tag.",
  },
  27: {
    intro: "Functional tests often miss styling and layout issues that users notice immediately. Visual regression testing automates the check for 'pixel-perfect' UI consistency across releases.",
    sections: [
      { heading: "Snapshot Testing", body: "Capture images of your UI and compare them against a baseline 'golden' version.", points: ["Detecting layout shifts", "Catching CSS regressions", "Cross-browser visual checks"] },
      { heading: "Handling Dynamic Content", body: "Mask or hide dates, random IDs, and user data to avoid false positives in visual tests.", points: ["Element masking", "Fixed viewports", "Animation stabilization"] },
      { heading: "Visual Review Workflow", body: "Integrate visual checks into your PR process so designers and devs can approve changes." },
    ],
    resources: [{ label: "Percy.io", url: "https://percy.io" }, { label: "Applitools", url: "https://applitools.com" }],
    action: "Add a basic visual snapshot test to your home page using Playwright or a dedicated tool.",
  },
  28: {
    intro: "As suites grow, execution time can become a bottleneck for CI/CD. Parallelisation and sharding distribute tests across multiple workers to provide fast feedback.",
    sections: [
      { heading: "Parallel Execution", body: "Run multiple tests at the same time on a single machine using worker processes.", points: ["Increasing throughput", "Managing test isolation", "Handling shared resources"] },
      { heading: "Sharding", body: "Split your test suite across multiple machines in CI to run huge suites in minutes.", points: ["Horizontal scaling", "Merging reports", "Optimizing CI costs"] },
      { heading: "Test Isolation", body: "Ensure tests don't depend on each other so they can run in any order and in parallel safely." },
    ],
    resources: [{ label: "Playwright: Parallelism", url: "https://playwright.dev/docs/test-parallel" }, { label: "Cypress: Parallelization", url: "https://docs.cypress.io/cloud/features/smart-orchestration/parallelization" }],
    action: "Enable parallel workers in your test config and measure the speed improvement.",
  },
  29: {
    intro: "Users access your application from a vast array of devices and browsers. Ensuring a consistent experience requires a smart strategy for cross-platform and responsive testing.",
    sections: [
      { heading: "The Browser Matrix", body: "Don't test everything everywhere. Choose a mix of browsers (Chromium, Firefox, WebKit) and devices based on your real user data.", points: ["Core browser engines", "Mobile emulation", "Legacy browser support"] },
      { heading: "Responsive Testing", body: "Test different viewports to ensure your layout adapts correctly to mobile, tablet, and desktop screens.", points: ["Viewport sizes", "Orientation changes", "Touch vs. Mouse interactions"] },
      { heading: "Cloud Grids", body: "Use services like BrowserStack or Sauce Labs to access thousands of real device and OS combinations." },
    ],
    resources: [{ label: "BrowserStack", url: "https://www.browserstack.com" }, { label: "Playwright: Emulation", url: "https://playwright.dev/docs/emulation" }],
    action: "Add a mobile viewport configuration to your test suite and run a critical journey.",
  },
  30: {
    intro: "You have mastered the tools and patterns of UI automation. Now you will combine these skills to build a production-ready framework that delivers real value.",
    sections: [
      { heading: "UI Automation Recap", body: "Key concepts covered.", points: ["Choosing the right tool for the job", "Maintainable patterns (POM/Screenplay)", "Resilient locators and flakiness control", "Parallelism and visual testing"] },
      { heading: "Building a Framework", body: "A good framework is more than just tests; it's reporting, logging, and integration into CI.", points: ["Clean project structure", "Custom fixtures and utilities", "Actionable reporting"] },
      { heading: "What's next", body: "Phase 4 shifts our focus down the pyramid to API and Contract Testing, where we build faster, more stable integration checks." },
    ],
    resources: [{ label: "Playwright: Reporters", url: "https://playwright.dev/docs/test-reporters" }],
    action: "Review your mini-framework: does it have clear reports, reusable fixtures, and parallel execution enabled?",
  },
};
