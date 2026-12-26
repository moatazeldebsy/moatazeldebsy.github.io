import type { QaLesson } from "../hundredDaysQaLessons";

export const phase2Lessons: Record<number, QaLesson> = {
  11: {
    intro: "A test strategy is not a static document; it is a living guide for how the team delivers quality. It aligns stakeholders on what is being tested, how, and by whom to ensure a shared vision.",
    sections: [
      { heading: "Scope & Objectives", body: "Define what is in and out of scope for testing. Clear objectives prevent 'testing everything' and focus effort on high-risk areas.", points: ["Project goals and quality targets", "In-scope vs. out-of-scope features", "Assumptions and constraints"] },
      { heading: "Testing Approach", body: "Outline the levels of testing, tools to be used, and the environment strategy.", points: ["Test levels (Unit, Integration, E2E)", "Tools for automation and manual testing", "Defect management process"] },
      { heading: "Success Metrics", body: "Decide how you will measure the effectiveness of your strategy. Metrics should drive improvement, not just reporting." },
    ],
    resources: [{ label: "ISTQB: Test Strategy", url: "https://www.istqb.org" }, { label: "Google Testing Blog", url: "https://testing.googleblog.com" }],
    action: "Draft a one-page test strategy for your current project, focusing on the top three risks.",
  },
  12: {
    intro: "Testing every possible input is impossible and inefficient. Equivalence partitioning and boundary value analysis focus your efforts on the inputs most likely to trigger defects.",
    sections: [
      { heading: "Equivalence Partitioning", body: "Group inputs into 'classes' where the system is expected to behave the same way. Test one value from each class to cover the whole range.", points: ["Valid and invalid partitions", "Reducing redundant test cases", "Handling diverse data types"] },
      { heading: "Boundary Value Analysis", body: "Bugs often hide at the edges of ranges. Focus tests on the exact boundaries and just outside them.", points: ["Min/Max values", "Just below and just above limits", "Common off-by-one errors"] },
      { heading: "Identifying Edge Cases", body: "Look beyond simple numbers to empty states, null values, and unusual character sets." },
    ],
    resources: [{ label: "Ministry of Testing: Test Design", url: "https://www.ministryoftesting.com" }, { label: "Martin Fowler: Testing Strategies", url: "https://martinfowler.com" }],
    action: "Pick a numeric input field in your app and list the equivalence classes and boundary values you would test.",
  },
  13: {
    intro: "Complex logic and workflows can be difficult to test thoroughly without a formal model. Decision tables and state transition diagrams help you map out all possible paths and outcomes.",
    sections: [
      { heading: "Decision Tables", body: "Use a table to map combinations of inputs to their resulting actions. This is perfect for complex business rules.", points: ["Conditions vs. Actions", "Identifying missing rules", "Simplifying logic"] },
      { heading: "State Transition Testing", body: "Model the system as a set of states and the events that trigger transitions between them.", points: ["State diagrams", "Valid and invalid transitions", "Ensuring all paths are explored"] },
      { heading: "Pairwise Testing", body: "When you have many parameters, use combinatorial testing to cover all pairs of inputs with significantly fewer tests." },
    ],
    resources: [{ label: "ISTQB Glossary", url: "https://glossary.istqb.org" }],
    action: "Draw a state transition diagram for a complex checkout or signup flow in your application.",
  },
  14: {
    intro: "Behavior-Driven Development (BDD) uses concrete examples to create a shared understanding of requirements. It bridges the gap between business needs and technical implementation through collaboration.",
    sections: [
      { heading: "The Three Amigos", body: "Product, Dev, and QA meet to discuss a feature before any code is written, ensuring everyone understands the 'what' and 'why'.", points: ["Shared understanding", "Discovering gaps early", "Agreeing on acceptance criteria"] },
      { heading: "Gherkin & Executable Specs", body: "Write requirements in 'Given/When/Then' format that can be automated as tests.", points: ["Natural language syntax", "Living documentation", "Focus on behavior, not implementation"] },
      { heading: "Example Mapping", body: "Use a simple structured technique to break down stories into rules and examples." },
    ],
    resources: [{ label: "Cucumber: BDD Guide", url: "https://cucumber.io" }, { label: "Dan North: Introducing BDD", url: "https://dannorth.net/introducing-bdd/" }],
    action: "Take a user story from your backlog and write three Gherkin scenarios for it.",
  },
  15: {
    intro: "Good tests need good data, but managing that data at scale is a significant challenge. Effective test data management ensures tests are reliable, repeatable, and privacy-compliant.",
    sections: [
      { heading: "Synthetic vs. Production Data", body: "Synthetic data is safe and controlled, while production data (if masked) provides realism.", points: ["Privacy compliance (GDPR)", "Generating realistic edge cases", "Avoiding PII in test environments"] },
      { heading: "Data Seeding Strategies", body: "Decide whether to seed data via APIs, DB scripts, or by creating it during test setup.", points: ["Speed vs. realism", "Data isolation between tests", "Cleanup and reset procedures"] },
      { heading: "Test Data Tools", body: "Use libraries to generate fake data or tools to manage database state." },
    ],
    resources: [{ label: "Testcontainers", url: "https://testcontainers.com/" }, { label: "Faker.js", url: "https://fakerjs.dev" }],
    action: "Audit your current test data: how much is manual, how much is hardcoded, and how much is PII?",
  },
  16: {
    intro: "A test is only as good as the environment it runs in. Stable, isolated, and representative environments are essential for getting trustworthy results.",
    sections: [
      { heading: "Environment Parity", body: "The closer your test environment is to production, the more confidence you have in your results.", points: ["Config management", "Infrastructure as Code", "Identical versions of dependencies"] },
      { heading: "Ephemeral Environments", body: "Create short-lived, isolated environments for every Pull Request to test changes in isolation.", points: ["Cloud scalability", "Cost optimization", "Instant feedback for developers"] },
      { heading: "Service Virtualization", body: "Use mocks and stubs to simulate external systems that are expensive or unstable." },
    ],
    resources: [{ label: "Docker Docs", url: "https://docs.docker.com" }, { label: "WireMock", url: "https://www.wiremock.io" }],
    action: "List the differences between your staging and production environments that could hide bugs.",
  },
  17: {
    intro: "As your test suite grows, staying organized becomes critical. Test case management tools help track coverage, results, and traceability without getting lost in spreadsheets.",
    sections: [
      { heading: "Organizing Test Suites", body: "Group tests logically by feature, priority, or type to make them easier to run and maintain.", points: ["Hierarchy and tags", "Suite maintenance", "Version control integration"] },
      { heading: "Traceability & Reporting", body: "Link tests to requirements to ensure full coverage and provide clear reports to stakeholders.", points: ["Requirements mapping", "Historical result analysis", "Automated dashboards"] },
      { heading: "Choosing the Right Tool", body: "Balance the overhead of management with the benefits of visibility and collaboration." },
    ],
    resources: [{ label: "Qase.io", url: "https://qase.io" }, { label: "TestRail", url: "https://www.testrail.com" }],
    action: "Evaluate your current test documentation. Is it searchable, up-to-date, and linked to requirements?",
  },
  18: {
    intro: "Shift-left testing means moving quality activities earlier in the development lifecycle. By testing requirements and designs before code is written, you catch bugs when they are cheapest to fix.",
    sections: [
      { heading: "Requirement Reviews", body: "Static testing of requirements finds ambiguities and missing logic before they become code.", points: ["Ask 'What if?'", "Check for testability", "Align on edge cases early"] },
      { heading: "Static Analysis", body: "Use tools to analyze code without executing it, catching potential bugs and maintainability issues.", points: ["Linters and type checkers", "Security vulnerability scans", "Complexity metrics"] },
      { heading: "Designing for Testability", body: "Advocate for hooks, APIs, and logs that make the system easier to test from the start." },
    ],
    resources: [{ label: "SonarSource", url: "https://www.sonarsource.com" }],
    action: "Review a new requirement or design doc today. Find two 'what if' scenarios that aren't addressed.",
  },
  19: {
    intro: "Not all bugs can be caught in pre-production environments. Shift-right testing uses production monitoring and controlled releases to ensure quality where it matters most.",
    sections: [
      { heading: "Feature Flags & Canaries", body: "Release features to a small subset of users first to limit the blast radius of potential failures.", points: ["Gradual rollouts", "Kill switches", "A/B testing for quality"] },
      { heading: "Synthetic Monitoring", body: "Run automated tests against production regularly to ensure critical journeys remain functional.", points: ["Continuous heartbeat", "Alerting on failure", "Proactive detection"] },
      { heading: "Observability as Testing", body: "Use logs, metrics, and traces to understand how your system behaves under real load." },
    ],
    resources: [{ label: "LaunchDarkly: Feature Flags", url: "https://launchdarkly.com" }, { label: "Honeycomb.io: Observability", url: "https://www.honeycomb.io" }],
    action: "Identify one feature that could be safely released behind a feature flag in your next sprint.",
  },
  20: {
    intro: "You have explored the strategic and design foundations of Quality Engineering. Now it's time to pull these pieces together into a cohesive plan for your project.",
    sections: [
      { heading: "Phase 2 Recap", body: "Key concepts covered.", points: ["Living test strategies", "Powerful test design techniques", "Shift-left and shift-right practices", "Modern test data and env management"] },
      { heading: "Drafting Your Strategy", body: "Combine your learnings into a single document that guides your team's quality efforts.", points: ["Define your 'North Star' for quality", "Choose your tools and techniques", "Set realistic goals"] },
      { heading: "What's next", body: "Phase 3 dives deep into UI Automation, where we turn these strategies into reliable, maintainable code using Playwright and Cypress." },
    ],
    resources: [{ label: "DORA: Capabilities", url: "https://dora.dev" }],
    action: "Complete your one-page test strategy and present it to one 'Amigo' (Dev or Product) for feedback.",
  },
};
