import type { QaLesson } from "../hundredDaysQaLessons";

export const phase7Lessons: Record<number, QaLesson> = {
  61: {
    intro: "Performance is a feature. If your application is too slow, users will leave. Performance testing ensures your system remains responsive and stable under various loads.",
    sections: [
      {
        heading: "Core Performance Types",
        body: "Different tests answer different questions about your system's limits.",
        points: ["Load Testing: how it handles expected user traffic", "Stress Testing: finding the breaking point", "Soak Testing: checking for memory leaks over time", "Spike Testing: handling sudden bursts of users"]
      },
      {
        heading: "Defining Baselines",
        body: "You can't know if you've improved unless you know where you started. Record 'normal' performance metrics to compare against future runs."
      },
      {
        heading: "Workload Modeling",
        body: "A good performance test mimics real user behaviour. Don't just hit one endpoint; simulate the most common user journeys."
      }
    ],
    resources: [
      { label: "BlazeMeter Performance Blog", url: "https://www.blazemeter.com/blog" },
      { label: "ISTQB Performance Testing Guide", url: "https://www.istqb.org/" }
    ],
    action: "Define 'normal' traffic for your app: how many users per hour, and what are the top 3 actions they perform?"
  },
  62: {
    intro: "k6 is a modern, developer-centric load testing tool. It uses JavaScript for scripting, making it easy for engineers to write and maintain performance tests.",
    sections: [
      {
        heading: "Scenarios and Virtual Users",
        body: "Define how many 'Virtual Users' (VUs) you want and how they should increase (ramp up) and decrease (ramp down) over time.",
        points: ["Simple scripts: plain JS", "Thresholds: pass/fail criteria (e.g., p95 < 500ms)", "Checks: functional assertions within the load test"]
      },
      {
        heading: "Developer Experience",
        body: "k6 runs as a single binary and integrates perfectly into CI pipelines, providing fast feedback on performance regressions."
      },
      {
        heading: "Visualizing Results",
        body: "k6 can output data to Grafana, InfluxDB, or its own cloud platform for deep analysis of performance trends."
      }
    ],
    resources: [
      { label: "k6 Documentation", url: "https://grafana.com/docs/k6/latest/" },
      { label: "k6 Examples", url: "https://grafana.com/docs/k6/latest/examples/" }
    ],
    action: "Install k6 and run a simple 10-VU load test against a non-production endpoint. What was the median response time?"
  },
  63: {
    intro: "JMeter and Gatling are the heavyweights of the performance testing world. JMeter is the classic GUI-based tool, while Gatling offers code-based tests in Java, Kotlin, Scala, JavaScript or TypeScript for high-throughput testing.",
    sections: [
      {
        heading: "Apache JMeter",
        body: "JMeter has been the industry standard for decades. It is highly extensible and supports a wide range of protocols beyond HTTP.",
        points: ["Thread Groups: simulating users", "Samplers: making requests", "Listeners: viewing results"]
      },
      {
        heading: "Gatling",
        body: "Gatling is built on Netty with a non-blocking engine, making it extremely efficient at simulating thousands of concurrent users with minimal hardware.",
        points: ["DSL: code-based test definitions", "High performance: asynchronous architecture", "Rich HTML reports"]
      },
      {
        heading: "Choosing Your Tool",
        body: "Use JMeter for its vast plugin ecosystem and GUI. Use Gatling when you need extreme scale or prefer a code-first approach."
      }
    ],
    resources: [
      { label: "Apache JMeter Documentation", url: "https://jmeter.apache.org/" },
      { label: "Gatling Documentation", url: "https://docs.gatling.io/" }
    ],
    action: "Compare the 'getting started' guide for JMeter and Gatling. Which one fits your team's skillset better?"
  },
  64: {
    intro: "Raw performance data is useless without proper analysis. Understanding percentiles and identifying bottlenecks is where the real work of a performance engineer begins.",
    sections: [
      {
        heading: "The Power of Percentiles",
        body: "Averages hide the truth. Use percentiles to understand the experience of all your users.",
        points: ["p50 (Median): what half the users see", "p95/p99: the 'tail' latency that impacts the unluckiest users", "Outliers: single requests that take significantly longer"]
      },
      {
        heading: "Finding Bottlenecks",
        body: "A bottleneck could be the database, the network, a poorly optimized query, or even a lack of CPU on the application server."
      },
      {
        heading: "Throughput vs. Latency",
        body: "Throughput is how much work the system does (req/sec); latency is how long each piece of work takes. You need to balance both."
      }
    ],
    resources: [
      { label: "Cloudflare: Understanding Latency", url: "https://www.cloudflare.com/learning/performance/glossary/what-is-latency/" },
      { label: "Google SRE Book: Monitoring", url: "https://sre.google/sre-book/monitoring-distributed-systems/" }
    ],
    action: "Look at your app's p99 latency for the last 24 hours. How much slower is it than the p50?"
  },
  65: {
    intro: "Server-side performance is only half the story. Frontend performance—how fast the page feels to the user—is equally important and is now a factor in search engine rankings.",
    sections: [
      {
        heading: "Core Web Vitals",
        body: "Google's three metrics for measuring user experience.",
        points: ["LCP (Largest Contentful Paint): loading speed", "INP (Interaction to Next Paint): responsiveness", "CLS (Cumulative Layout Shift): visual stability"]
      },
      {
        heading: "Lighthouse and WebPageTest",
        body: "Use these tools to audit your site and get a list of specific optimizations like image compression or removing unused JS."
      },
      {
        heading: "Real User Monitoring (RUM)",
        body: "Synthetic tests are a snapshot. RUM collects data from real users in the wild, accounting for different devices and network speeds."
      }
    ],
    resources: [
      { label: "web.dev: Core Web Vitals", url: "https://web.dev/articles/vitals" },
      { label: "PageSpeed Insights", url: "https://pagespeed.web.dev/" }
    ],
    action: "Run a Lighthouse report on your homepage. What is your 'Performance' score and your LCP value?"
  },
  66: {
    intro: "Performance testing shouldn't be a one-off event before a big release. Integrating performance checks into your CI/CD pipeline helps catch regressions early.",
    sections: [
      {
        heading: "Performance Budgets",
        body: "Set strict limits on metrics like bundle size or response time. If a PR exceeds the budget, the build fails.",
        points: ["Bundle size limits", "Response time thresholds", "Resource count limits (e.g., number of JS files)"]
      },
      {
        heading: "Trend Tracking",
        body: "Automated tools can compare current test results with the main branch, alerting you if performance drops by more than a certain percentage."
      },
      {
        heading: "Smoke Performance Tests",
        body: "Run a very small load test in every build to ensure that basic features still respond within acceptable limits."
      }
    ],
    resources: [
      { label: "k6 CI/CD Integration", url: "https://grafana.com/docs/k6/latest/testing-guides/automated-performance-testing/" },
      { label: "Lighthouse CI Documentation", url: "https://github.com/GoogleChrome/lighthouse-ci" }
    ],
    action: "Set a 'performance budget' for your main JS bundle (e.g., 200kb) and check if you are currently meeting it."
  },
  67: {
    intro: "Reliability is defined by your users' expectations. Service Level Objectives (SLOs) and Error Budgets turn vague goals like 'high availability' into measurable engineering targets.",
    sections: [
      {
        heading: "SLI, SLO, and SLA",
        body: "Understanding the hierarchy of reliability metrics.",
        points: ["SLI (Indicator): what you measure (e.g., latency)", "SLO (Objective): your target (e.g., p95 < 200ms)", "SLA (Agreement): the legal promise to users"]
      },
      {
        heading: "The Error Budget",
        body: "If your SLO is 99.9%, you have a 0.1% 'error budget'. If you exceed it, the team must prioritise stability over new features."
      },
      {
        heading: "Measuring Success",
        body: "SLOs should be based on user journeys, not just server health. 'Users can log in' is a better SLO than 'CPU is under 80%'."
      }
    ],
    resources: [
      { label: "Google SRE: Service Level Objectives", url: "https://sre.google/sre-book/service-level-objectives/" },
      { label: "OpenSLO Specification", url: "https://openslo.com/" }
    ],
    action: "Identify one critical user journey and draft a simple SLO for it (e.g., '99% of checkouts should succeed')."
  },
  68: {
    intro: "Chaos engineering is the discipline of experimenting on a system in order to build confidence in the system's capability to withstand turbulent conditions in production.",
    sections: [
      {
        heading: "Breaking Things on Purpose",
        body: "You don't wait for a disaster; you create a controlled one to see how the system reacts.",
        points: ["Kill a random pod/server", "Inject network latency", "Simulate a database failure"]
      },
      {
        heading: "The Scientific Method",
        body: "Form a hypothesis ('If this DB fails, the cache will take over'), run the experiment, and measure the result."
      },
      {
        heading: "Minimizing Blast Radius",
        body: "Start small. Run chaos experiments in staging first, and only move to production once you are confident in your system's resilience."
      }
    ],
    resources: [
      { label: "Principles of Chaos Engineering", url: "https://principlesofchaos.org/" },
      { label: "Chaos Mesh Documentation", url: "https://chaos-mesh.org/" }
    ],
    action: "Run a 'Game Day' with your team: walk through what would happen if your primary database went offline for 10 minutes."
  },
  69: {
    intro: "Testing tells you how the system *should* work; observability tells you how it *is* working. For modern testers, logs, metrics, and traces are essential for debugging complex systems.",
    sections: [
      {
        heading: "The Three Pillars",
        body: "Observability is built on three types of data.",
        points: ["Logs: detailed records of specific events", "Metrics: aggregations over time (e.g., request rate)", "Traces: the journey of a single request across services"]
      },
      {
        heading: "OpenTelemetry",
        body: "OpenTelemetry is the industry standard for collecting and sending observability data to your tools of choice."
      },
      {
        heading: "Testing with Traces",
        body: "Use distributed tracing to see exactly which microservice caused an E2E test to fail, rather than guessing from a generic error message."
      }
    ],
    resources: [
      { label: "OpenTelemetry Documentation", url: "https://opentelemetry.io/" },
      { label: "Grafana Documentation", url: "https://grafana.com/docs/" }
    ],
    action: "Find a trace for a failed request in your system. Can you identify every service that request touched?"
  },
  70: {
    intro: "Phase 7 has covered the critical aspects of performance and reliability. Now it is time to put it all together into a comprehensive plan for a real service.",
    sections: [
      {
        heading: "Phase 7 Recap",
        body: "Key performance and reliability takeaways.",
        points: ["Performance is a user feature, not just a technical metric", "Use tools like k6 for developer-friendly load testing", "Percentiles (p95/p99) matter more than averages", "SLOs and Error Budgets manage reliability targets", "Chaos engineering and observability build long-term confidence"]
      },
      {
        heading: "Creating a Performance Plan",
        body: "A good performance plan defines the workload model, the success criteria (SLOs), and the schedule for ongoing testing and monitoring."
      },
      {
        heading: "What's next",
        body: "Phase 8 shifts focus to Security and Accessibility — ensuring your application is safe for all users and inclusive for everyone."
      }
    ],
    resources: [
      { label: "Google SRE Workbook", url: "https://sre.google/workbook/table-of-contents/" },
      { label: "Prometheus Documentation", url: "https://prometheus.io/docs/introduction/overview/" }
    ],
    action: "Draft a one-page performance and reliability plan for your highest-traffic service."
  }
};
