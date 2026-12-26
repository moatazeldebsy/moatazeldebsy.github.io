import type { QaLesson } from "../hundredDaysQaLessons";

export const phase5Lessons: Record<number, QaLesson> = {
  41: {
    intro: "Continuous Integration is the heartbeat of modern software development. Integrating tests into the pipeline ensures that every code change is validated automatically before it reaches users.",
    sections: [
      {
        heading: "Pipeline Stages",
        body: "Tests should be distributed across stages to balance speed and confidence.",
        points: ["Commit stage: Unit tests and linting (seconds)", "Integration stage: API and contract tests (minutes)", "Staging stage: E2E and performance tests (longer)"]
      },
      {
        heading: "Fast Feedback",
        body: "The primary goal of CI is fast feedback. If a build takes an hour to fail, developers lose context and productivity drops."
      },
      {
        heading: "Gates and Blocking",
        body: "A pipeline acts as a gatekeeper. If a critical test fails, the pipeline must block the merge to protect the production environment."
      }
    ],
    resources: [
      { label: "GitHub Actions Documentation", url: "https://docs.github.com/en/actions" },
      { label: "GitLab CI/CD Documentation", url: "https://docs.gitlab.com/ci/" }
    ],
    action: "Map out your current deployment pipeline and identify where each type of test runs today."
  },
  42: {
    intro: "Quality gates are automated checks that enforce standards at specific points in the delivery process. They ensure that code meets a minimum bar for security, reliability, and maintainability.",
    sections: [
      {
        heading: "Defining Thresholds",
        body: "Decide what failure looks like for your project.",
        points: ["Code coverage percentage", "Number of critical security vulnerabilities", "Static analysis 'smell' count"]
      },
      {
        heading: "SonarQube and Quality Profiles",
        body: "Tools like SonarQube allow teams to define 'Quality Profiles' that define the rules for a passing grade."
      },
      {
        heading: "Incremental Enforcement",
        body: "Avoid blocking everything at once. Start by gating only 'new' code issues to allow legacy debt to be handled separately."
      }
    ],
    resources: [
      { label: "SonarQube Documentation", url: "https://docs.sonarsource.com/sonarqube-server" },
      { label: "Snyk Security Gates", url: "https://snyk.io/" }
    ],
    action: "Look at your last 5 builds. Would they have passed a strict quality gate of 80% coverage and zero critical vulnerabilities?"
  },
  43: {
    intro: "As test suites grow, running every test for every change becomes unsustainable. Test Impact Analysis (TIA) uses dependency graphs to run only the tests relevant to the modified code.",
    sections: [
      {
        heading: "Selective Execution",
        body: "By mapping code changes to test coverage, TIA drastically reduces pipeline execution time.",
        points: ["Change detection: identifying modified files", "Dependency tracking: seeing what uses those files", "Test selection: running only affected tests"]
      },
      {
        heading: "Implementation Strategies",
        body: "TIA can be implemented via build tools like Nx, Bazel, or specialized testing frameworks that track coverage per test."
      },
      {
        heading: "Risk vs. Speed",
        body: "While TIA is fast, you should still run the full suite periodically (e.g., nightly) to catch edge cases missed by the analysis."
      }
    ],
    resources: [
      { label: "Nx Affected Commands", url: "https://nx.dev/docs/features/ci-features/affected" },
      { label: "Bazel Documentation", url: "https://bazel.build/" }
    ],
    action: "Check if your build tool supports 'affected' or 'changed' flags. Try running only the tests for your last commit."
  },
  44: {
    intro: "Test results are only useful if people read them. Clear reporting and dashboards turn raw data into actionable insights for the whole team.",
    sections: [
      {
        heading: "Standard Reporting Formats",
        body: "JUnit XML is the industry standard format that most CI tools and dashboards use to parse test results.",
        points: ["Passed/Failed status", "Error messages and stack traces", "Execution time per test"]
      },
      {
        heading: "Visual Dashboards",
        body: "Tools like Allure provide rich, interactive reports with screenshots, videos, and history trends."
      },
      {
        heading: "Trend Analysis",
        body: "A single failure is an incident; a rising failure rate is a pattern. Use dashboards to track flakiness and performance regressions over time."
      }
    ],
    resources: [
      { label: "Allure Report Documentation", url: "https://allurereport.org/docs/" },
      { label: "ReportPortal Documentation", url: "https://reportportal.io/docs/" }
    ],
    action: "Generate an Allure report for one of your test suites and share the visual summary with a teammate."
  },
  45: {
    intro: "Flaky tests often stem from shared, unstable environments. Containerised infrastructure allows you to spin up fresh, disposable databases and services for every test run.",
    sections: [
      {
        heading: "Testcontainers",
        body: "Testcontainers is a library that provides lightweight, throwaway instances of common databases, message brokers, or anything that can run in a Docker container.",
        points: ["Deterministic state: start from a clean slate", "Isolation: tests don't interfere with each other", "Version parity: test against the exact DB version used in prod"]
      },
      {
        heading: "Ephemeral Environments",
        body: "Modern platforms can spin up a full 'preview' environment for every Pull Request, allowing for full E2E testing in a production-like setting."
      },
      {
        heading: "Docker Compose in CI",
        body: "Use Docker Compose to orchestrate multiple services locally and in the pipeline for integration testing."
      }
    ],
    resources: [
      { label: "Testcontainers Official Site", url: "https://testcontainers.com/" },
      { label: "Docker Documentation", url: "https://docs.docker.com/" }
    ],
    action: "Try running one of your integration tests using a Testcontainer instead of a shared development database."
  },
  46: {
    intro: "The cheapest bug to fix is the one that never gets written. Static analysis tools scan code without executing it, catching syntax errors, security flaws, and style violations.",
    sections: [
      {
        heading: "Linters and Type Checks",
        body: "ESLint and TypeScript provide the first line of defense, catching common mistakes as you type.",
        points: ["Unused variables", "Type mismatches", "Potential null pointer exceptions"]
      },
      {
        heading: "Security Scanning (SAST)",
        body: "Static Application Security Testing (SAST) tools like Semgrep search for dangerous patterns like SQL injection or hardcoded secrets."
      },
      {
        heading: "Automated Reviewers",
        body: "Integrate these tools into your IDE and CI to ensure code quality is checked before a human even looks at the PR."
      }
    ],
    resources: [
      { label: "ESLint Documentation", url: "https://eslint.org/" },
      { label: "Semgrep Documentation", url: "https://semgrep.dev/" }
    ],
    action: "Add a new lint rule to your project that addresses a common mistake your team makes, and run it across the codebase."
  },
  47: {
    intro: "Code coverage tells you which lines were executed, but not if they were actually tested. Mutation testing 'mutates' your code to see if your tests notice the change.",
    sections: [
      {
        heading: "How it Works",
        body: "A mutation tool changes a small part of your code (e.g., changing + to -) and runs your tests. If the tests still pass, the 'mutant' survived, meaning your test suite is weak.",
        points: ["Killed mutant: tests failed (good)", "Survived mutant: tests passed (bad)", "Mutation score: the percentage of killed mutants"]
      },
      {
        heading: "Stryker and PIT",
        body: "Stryker (JS/TS) and PIT (Java) are the leading tools for bringing mutation testing into your workflow."
      },
      {
        heading: "Quality over Quantity",
        body: "A 100% code coverage suite can have a 0% mutation score if it has no assertions. Focus on writing tests that actually catch bugs."
      }
    ],
    resources: [
      { label: "Stryker Mutator Documentation", url: "https://stryker-mutator.io/" },
      { label: "PIT Mutation Testing", url: "https://pitest.org/" }
    ],
    action: "Run Stryker on a single small file in your project. How many mutants survived your existing tests?"
  },
  48: {
    intro: "Infrastructure is code, and code needs tests. Validating your Terraform, Helm, or Kubernetes manifests prevents misconfigurations that lead to downtime or security breaches.",
    sections: [
      {
        heading: "Policy as Code",
        body: "Use tools like OPA (Open Policy Agent) or Checkov to ensure your infrastructure follows security best practices.",
        points: ["Public S3 buckets", "Open security groups", "Missing resource limits"]
      },
      {
        heading: "Plan Testing",
        body: "Run 'terraform plan' and use tools to assert that the plan only contains the changes you expect."
      },
      {
        heading: "Integration Testing for Infra",
        body: "Terratest allows you to write Go tests that actually provision real infrastructure, verify it works, and then tear it down."
      }
    ],
    resources: [
      { label: "Terratest Documentation", url: "https://terratest.gruntwork.io/" },
      { label: "Checkov Documentation", url: "https://www.checkov.io/" }
    ],
    action: "Run Checkov against one of your CloudFormation or Terraform files to find common misconfigurations."
  },
  49: {
    intro: "Internal Developer Platforms (IDPs) help scale quality by making the right way the easy way. By baking quality into 'Golden Paths', you ensure every new service starts with a solid foundation.",
    sections: [
      {
        heading: "Golden Paths",
        body: "Provide templates that come pre-configured with CI pipelines, linting, and basic test suites.",
        points: ["Standardised CI templates", "Pre-configured monitoring", "Built-in security scanning"]
      },
      {
        heading: "Quality Scorecards",
        body: "Use tools like Backstage to display a 'scorecard' for every service, showing its test coverage, health, and compliance status."
      },
      {
        heading: "Self-Service Quality",
        body: "Empower developers to run their own performance or security scans on demand through the platform."
      }
    ],
    resources: [
      { label: "Backstage Documentation", url: "https://backstage.io/" },
      { label: "Internal Developer Platform Guide", url: "https://internaldeveloperplatform.org/" }
    ],
    action: "Identify one manual step in your service setup process that could be automated into a 'Golden Path'."
  },
  50: {
    intro: "It is time to reflect on Phase 5 and apply these CI/CD and Shift-Left principles to a real-world pipeline makeover.",
    sections: [
      {
        heading: "Phase 5 Recap",
        body: "Key takeaways from this phase.",
        points: ["Pipelines are the backbone of quality", "Gating ensures standards are met", "TIA and containers speed up feedback", "Static analysis and mutation testing improve code depth", "IDPs scale quality across the org"]
      },
      {
        heading: "Pipeline Audit",
        body: "Evaluate a pipeline based on three metrics: Lead Time (speed), Change Failure Rate (stability), and Developer Satisfaction (ease of use)."
      },
      {
        heading: "What's next",
        body: "Phase 6 moves into the mobile world — exploring how to test and release apps on iOS and Android with confidence."
      }
    ],
    resources: [
      { label: "DORA Metrics Guide", url: "https://dora.dev/guides/dora-metrics/" },
      { label: "Accelerate Book", url: "https://itrevolution.com/product/accelerate/" }
    ],
    action: "Draft a 'Pipeline Makeover' plan for your project. What is the one change that would provide the most value today?"
  }
};
