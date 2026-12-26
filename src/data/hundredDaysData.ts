export interface DayContent {
  day: number;
  title: string;
  description: string;
  topics: string[];
  tools?: string[];
  resources?: { label: string; url: string }[];
  tip?: string;
}

export interface Phase {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  days: DayContent[];
}

export const phases: Phase[] = [
  {
    id: "foundations",
    number: 1,
    title: "Foundations",
    subtitle: "What is Platform Engineering, DevEx principles, team topologies",
    days: [
      { day: 1, title: "What is Platform Engineering?", description: "Understand the discipline of building and maintaining internal developer platforms to accelerate software delivery.", topics: ["Platform Engineering definition", "History & evolution", "Platform vs. DevOps"], tools: ["Backstage", "Humanitec"], tip: "Start by mapping the developer journey in your org." },
      { day: 2, title: "The Developer Experience (DevEx) Manifesto", description: "Learn why developer experience matters and how it impacts productivity, retention, and business outcomes.", topics: ["DevEx pillars", "Cognitive load", "Flow state"], tip: "Survey your developers — ask what slows them down most." },
      { day: 3, title: "Team Topologies for Platforms", description: "Explore how Team Topologies (stream-aligned, platform, enabling, complicated-subsystem) shape platform orgs.", topics: ["Team types", "Interaction modes", "Cognitive load theory"], resources: [{ label: "Team Topologies Book", url: "https://teamtopologies.com" }] },
      { day: 4, title: "Platform as a Product", description: "Treat your internal platform like a product — with users, feedback loops, and a roadmap.", topics: ["Product thinking", "User research", "Platform roadmaps"], tip: "Identify your platform's top 3 'customers' and their pain points." },
      { day: 5, title: "The Thinnest Viable Platform", description: "Start small. Build just enough to solve the biggest developer friction, then iterate.", topics: ["MVP platforms", "Incremental adoption", "Quick wins"], tools: ["Notion", "Miro"] },
      { day: 6, title: "Measuring Developer Productivity", description: "Explore frameworks like DORA and SPACE for measuring what matters.", topics: ["DORA metrics", "SPACE framework", "Lead time, recovery time"], resources: [{ label: "DORA State of DevOps", url: "https://dora.dev" }] },
      { day: 7, title: "Cognitive Load & Developer Friction", description: "Identify sources of unnecessary cognitive load and reduce friction in daily workflows.", topics: ["Intrinsic vs. extraneous load", "Friction logs", "Onboarding"], tip: "Create a friction log: shadow a new developer for a day." },
      { day: 8, title: "Platform Engineering vs. SRE vs. DevOps", description: "Clarify the differences and intersections between these related disciplines.", topics: ["Role boundaries", "Shared responsibilities", "Cultural aspects"], },
      { day: 9, title: "Building a Platform Team", description: "How to staff, structure, and position a platform engineering team for success.", topics: ["Hiring profiles", "Team charter", "Stakeholder alignment"], tip: "Write a team charter before writing any code." },
      { day: 10, title: "Phase 1 Review & Reflection", description: "Consolidate your learning, assess your org's platform maturity, and set goals.", topics: ["Maturity assessment", "Goal setting", "Action planning"] },
    ],
  },
  {
    id: "developer-portals",
    number: 2,
    title: "Developer Portals & Catalogs",
    subtitle: "Backstage, Port, service catalogs, and developer self-service UIs",
    days: [
      { day: 11, title: "What is a Developer Portal?", description: "Understand the role of developer portals as the front door to your platform.", topics: ["Portal vs. catalog", "Self-service UIs", "Documentation hubs"], tools: ["Backstage", "Port", "Cortex"] },
      { day: 12, title: "Introduction to Backstage", description: "Deep dive into Spotify's open-source developer portal and its plugin architecture.", topics: ["Backstage architecture", "Software catalog", "Plugin system"], resources: [{ label: "Backstage.io", url: "https://backstage.io" }] },
      { day: 13, title: "Service Catalogs & Ownership", description: "Build a single pane of glass for all services, their owners, and their metadata.", topics: ["Service ownership", "Metadata standards", "API documentation"], tip: "Every service should have a clear owner — no orphans." },
      { day: 14, title: "Software Templates & Scaffolding", description: "Create golden templates that let developers spin up new services in minutes.", topics: ["Cookiecutter", "Backstage templates", "Yeoman"], tools: ["Backstage Software Templates", "Cookiecutter"] },
      { day: 15, title: "API Documentation & Discovery", description: "Make APIs discoverable and well-documented through your developer portal.", topics: ["OpenAPI specs", "API versioning", "GraphQL schemas"], tools: ["Swagger", "Stoplight", "GraphiQL"] },
      { day: 16, title: "TechDocs & Documentation-as-Code", description: "Embed documentation in your repos and surface it through your portal.", topics: ["Docs-as-code", "MkDocs", "TechDocs plugin"], resources: [{ label: "Backstage TechDocs", url: "https://backstage.io/docs/features/techdocs/" }] },
      { day: 17, title: "Port.io & No-Code Portals", description: "Explore Port's approach to building developer portals without heavy customization.", topics: ["Port blueprints", "Self-service actions", "Scorecards"], tools: ["Port"] },
      { day: 18, title: "Search & Discoverability", description: "Make everything findable — services, docs, APIs, runbooks, and people.", topics: ["Search indexing", "Tagging strategies", "Knowledge graphs"], tip: "If developers can't find it, it doesn't exist." },
      { day: 19, title: "Portal Adoption Strategies", description: "Getting developers to actually use your portal — incentives, integrations, and habits.", topics: ["Adoption metrics", "Developer advocacy", "Gamification"], },
      { day: 20, title: "Phase 2 Review & Hands-On", description: "Set up a basic Backstage instance or evaluate a portal tool for your team.", topics: ["Hands-on setup", "Evaluation criteria", "Next steps"] },
    ],
  },
  {
    id: "internal-developer-platforms",
    number: 3,
    title: "Internal Developer Platforms",
    subtitle: "IDP design, golden paths, self-service infrastructure",
    days: [
      { day: 21, title: "Anatomy of an Internal Developer Platform", description: "Understand the layers of an IDP: portal, orchestrator, integrations, and resources.", topics: ["IDP reference architecture", "Platform layers", "Abstraction levels"], tools: ["Humanitec", "Kratix"] },
      { day: 22, title: "Golden Paths & Paved Roads", description: "Design opinionated, happy paths that make the right thing the easy thing.", topics: ["Golden path design", "Guardrails vs. gates", "Sensible defaults"], tip: "Golden paths should feel like shortcuts, not constraints." },
      { day: 23, title: "Self-Service Infrastructure", description: "Enable developers to provision what they need without filing tickets.", topics: ["Self-service catalogs", "Request workflows", "Approval gates"], tools: ["Backstage", "Port", "HCP Terraform"] },
      { day: 24, title: "Platform Orchestration", description: "Coordinate resource provisioning across multiple tools and clouds.", topics: ["Score specification", "Platform orchestrators", "Resource graphs"], tools: ["Humanitec", "Score"] },
      { day: 25, title: "Environment Management", description: "Manage dev, staging, and production environments consistently and efficiently.", topics: ["Environment parity", "Preview environments", "Namespace strategies"], tools: ["Kubernetes namespaces", "Vercel", "Argo CD"] },
      { day: 26, title: "Database & State Management", description: "Provide managed database experiences — provisioning, migrations, and backups.", topics: ["DB-as-a-service", "Schema migrations", "Backup strategies"], tools: ["RDS", "Cloud SQL", "PlanetScale"] },
      { day: 27, title: "Secrets & Configuration Management", description: "Centralize secrets and config without burdening developers.", topics: ["Secret rotation", "Config injection", "External secrets"], tools: ["Vault", "AWS Secrets Manager", "External Secrets Operator"] },
      { day: 28, title: "Multi-Cloud & Hybrid Strategies", description: "Design platforms that work across clouds and on-premises environments.", topics: ["Cloud abstraction", "Portability", "Vendor lock-in"], },
      { day: 29, title: "Platform APIs & Contracts", description: "Define clear APIs and contracts between your platform and its consumers.", topics: ["API design", "Platform contracts", "Backward compatibility"], tip: "Version your platform APIs just like product APIs." },
      { day: 30, title: "Phase 3 Review & Architecture Exercise", description: "Design an IDP architecture for a hypothetical company.", topics: ["Architecture review", "Design exercise", "Peer feedback"] },
    ],
  },
  {
    id: "cicd-automation",
    number: 4,
    title: "CI/CD & Automation",
    subtitle: "Pipeline design, GitOps, deployment strategies",
    days: [
      { day: 31, title: "CI/CD Fundamentals for Platform Teams", description: "Build CI/CD pipelines that are fast, reliable, and developer-friendly.", topics: ["Pipeline design", "Build caching", "Parallelization"], tools: ["GitHub Actions", "GitLab CI", "CircleCI"] },
      { day: 32, title: "GitOps Principles", description: "Use Git as the single source of truth for infrastructure and application state.", topics: ["GitOps workflow", "Declarative config", "Reconciliation loops"], tools: ["Argo CD", "Flux"] },
      { day: 33, title: "Deployment Strategies", description: "Choose the right deployment strategy: blue-green, canary, rolling, or feature flags.", topics: ["Blue-green deploys", "Canary releases", "Feature flags"], tools: ["LaunchDarkly", "Argo Rollouts", "Flagger"] },
      { day: 34, title: "Pipeline as Code", description: "Define pipelines in code, version them, and share them across teams.", topics: ["Reusable workflows", "Shared pipelines", "Template libraries"], tools: ["GitHub Actions reusable workflows", "Dagger"] },
      { day: 35, title: "Build Systems & Monorepos", description: "Manage large codebases efficiently with modern build systems.", topics: ["Monorepo strategies", "Incremental builds", "Affected analysis"], tools: ["Nx", "Bazel", "Turborepo"] },
      { day: 36, title: "Artifact Management", description: "Store, version, and distribute build artifacts securely.", topics: ["Container registries", "Package management", "SBOM"], tools: ["Artifactory", "ECR", "GitHub Packages"] },
      { day: 37, title: "Contract Testing & Quality Gates", description: "Replace brittle end-to-end tests with consumer-driven contract tests so teams ship independently with confidence.", topics: ["Consumer-driven contracts", "Pact broker", "Quality gates in CI", "Test pyramid"], tools: ["Pact", "PactFlow", "Playwright"], tip: "Contract tests catch integration breaks in seconds — without spinning up the whole stack." },
      { day: 38, title: "Release Management", description: "Automate versioning, changelogs, and release processes.", topics: ["Semantic versioning", "Automated changelogs", "Release trains"], tools: ["Semantic Release", "Changesets", "Release Please"] },
      { day: 39, title: "CI/CD Security", description: "Secure your pipelines against supply chain attacks and misconfigurations.", topics: ["Pipeline hardening", "OIDC tokens", "Least privilege"], resources: [{ label: "SLSA Framework", url: "https://slsa.dev" }] },
      { day: 40, title: "Phase 4 Review & Pipeline Audit", description: "Audit an existing CI/CD pipeline and identify improvement opportunities.", topics: ["Pipeline audit", "Optimization", "Metrics review"] },
    ],
  },
  {
    id: "infrastructure-as-code",
    number: 5,
    title: "Infrastructure as Code",
    subtitle: "Terraform, Pulumi, Crossplane, and IaC best practices",
    days: [
      { day: 41, title: "IaC Fundamentals", description: "Understand why infrastructure as code is essential for platform engineering.", topics: ["Declarative vs. imperative", "State management", "Drift detection"], tools: ["Terraform", "Pulumi", "CloudFormation"] },
      { day: 42, title: "Terraform Deep Dive", description: "Master Terraform modules, state management, and workspace strategies.", topics: ["Modules", "Remote state", "Workspaces"], tools: ["Terraform", "HCP Terraform"] },
      { day: 43, title: "Pulumi & Programming Languages for IaC", description: "Use real programming languages instead of DSLs for infrastructure.", topics: ["TypeScript IaC", "Python IaC", "Testing infrastructure code"], tools: ["Pulumi"], tip: "Use the language your team already knows." },
      { day: 44, title: "Crossplane & Kubernetes-Native IaC", description: "Manage cloud resources using Kubernetes custom resources.", topics: ["Compositions", "XRDs", "Provider configs"], tools: ["Crossplane"] },
      { day: 45, title: "IaC Testing & Validation", description: "Test your infrastructure code before it hits production.", topics: ["Unit testing IaC", "Policy validation", "Plan reviews"], tools: ["Terratest", "Checkov", "OPA"] },
      { day: 46, title: "IaC Modules & Reusability", description: "Create reusable, versioned modules that platform consumers can compose.", topics: ["Module registries", "Versioning", "Documentation"], tip: "Treat IaC modules like internal libraries — version and document them." },
      { day: 47, title: "Cost Management with IaC", description: "Estimate and control cloud costs directly from your infrastructure code.", topics: ["Cost estimation", "Tagging strategies", "Budget alerts"], tools: ["Infracost", "AWS Cost Explorer"] },
      { day: 48, title: "Compliance & Policy as Code", description: "Enforce organizational policies automatically through code.", topics: ["OPA/Rego", "Sentinel", "Guardrails"], tools: ["OPA", "Sentinel", "Kyverno"] },
      { day: 49, title: "IaC at Scale", description: "Manage hundreds of resources and environments without losing control.", topics: ["Blast radius", "State splitting", "Automation"], },
      { day: 50, title: "Phase 5 Review & Module Challenge", description: "Build a reusable IaC module and document it for your team.", topics: ["Module design", "Documentation", "Peer review"] },
    ],
  },
  {
    id: "observability",
    number: 6,
    title: "Observability & Reliability",
    subtitle: "Monitoring, SLOs, incident management, and operational excellence",
    days: [
      { day: 51, title: "Observability Fundamentals", description: "Understand the three pillars: logs, metrics, and traces.", topics: ["Three pillars", "Observability vs. monitoring", "Signal types"], tools: ["Datadog", "Grafana", "New Relic"] },
      { day: 52, title: "Structured Logging", description: "Implement consistent, queryable logging across all services.", topics: ["Log formats", "Correlation IDs", "Log aggregation"], tools: ["ELK Stack", "Loki", "Fluentd"] },
      { day: 53, title: "Distributed Tracing", description: "Trace requests across microservices to identify bottlenecks and failures.", topics: ["Trace context", "Span attributes", "Sampling strategies"], tools: ["Jaeger", "Zipkin", "OpenTelemetry"] },
      { day: 54, title: "OpenTelemetry", description: "Adopt the vendor-neutral standard for collecting telemetry data.", topics: ["OTel SDK", "Collectors", "Auto-instrumentation"], tools: ["OpenTelemetry"], resources: [{ label: "OpenTelemetry Docs", url: "https://opentelemetry.io" }] },
      { day: 55, title: "SLOs, SLIs, and Error Budgets", description: "Define service level objectives and use error budgets to balance velocity and reliability.", topics: ["SLO definition", "Error budget policies", "SLI selection"], tip: "Start with 2-3 SLOs per service, not 20." },
      { day: 56, title: "Alerting That Doesn't Suck", description: "Design alerts that are actionable, not noisy.", topics: ["Alert fatigue", "Severity levels", "Runbooks"], tip: "Every alert should have a runbook. No runbook = no alert." },
      { day: 57, title: "Incident Management", description: "Build a culture and process for effective incident response.", topics: ["Incident classification", "On-call rotations", "War rooms"], tools: ["PagerDuty", "Jira Service Management", "incident.io"] },
      { day: 58, title: "Post-Incident Reviews (Blameless)", description: "Learn from failures without finger-pointing.", topics: ["Blameless culture", "Contributing factors", "Action items"], resources: [{ label: "Etsy Debriefing Guide", url: "https://extfiles.etsy.com/DebriefingFacilitationGuide.pdf" }] },
      { day: 59, title: "Chaos Engineering", description: "Proactively test system resilience by injecting failures.", topics: ["Chaos experiments", "Steady state", "Blast radius"], tools: ["Gremlin", "Litmus", "Chaos Monkey"] },
      { day: 60, title: "Phase 6 Review & SLO Workshop", description: "Define SLOs for a real service and create an error budget policy.", topics: ["SLO workshop", "Dashboard design", "Review"] },
    ],
  },
  {
    id: "developer-productivity",
    number: 7,
    title: "Developer Productivity",
    subtitle: "DORA metrics, developer surveys, DX measurement, and tooling",
    days: [
      { day: 61, title: "Defining Developer Productivity", description: "Go beyond lines of code — understand what truly makes developers productive.", topics: ["Productivity dimensions", "Output vs. outcomes", "Flow state"], },
      { day: 62, title: "DORA Metrics Deep Dive", description: "Master the five metrics: deployment frequency, lead time, recovery time, change failure rate, and rework rate.", topics: ["DORA metrics", "Benchmarking", "Improvement strategies"], resources: [{ label: "DORA Quick Check", url: "https://dora.dev/quickcheck/" }] },
      { day: 63, title: "The SPACE Framework", description: "A multi-dimensional framework for understanding developer productivity.", topics: ["Satisfaction", "Performance", "Activity", "Communication", "Efficiency"], },
      { day: 64, title: "Developer Surveys & Feedback Loops", description: "Design surveys that surface actionable insights about developer experience.", topics: ["Survey design", "Pulse surveys", "Qualitative feedback"], tip: "Run quarterly DX surveys with max 15 questions." },
      { day: 65, title: "Developer Onboarding", description: "Reduce time-to-first-commit for new developers from weeks to hours.", topics: ["Onboarding playbooks", "Dev environments", "Buddy systems"], tools: ["Codespaces", "Coder", "Dev Containers"] },
      { day: 66, title: "Local Development Environments", description: "Make local development fast, consistent, and reliable.", topics: ["Dev containers", "Hot reload", "Local vs. remote dev"], tools: ["Docker", "Tilt", "Skaffold", "Dev Containers"] },
      { day: 67, title: "Code Review & Collaboration", description: "Optimize code review processes to reduce friction and improve quality.", topics: ["Review guidelines", "Automated checks", "PR size limits"], tip: "PRs over 400 lines rarely get meaningful reviews." },
      { day: 68, title: "Copilot Org-Wide Rollout (Crawl → Walk → Run)", description: "Roll out AI coding assistants to your whole org safely — guardrails, measurement, and adoption phases that actually stick.", topics: ["Crawl/Walk/Run adoption", "Copilot guardrails", "Measuring impact", "Policy & licensing"], tools: ["GitHub Copilot", "Copilot Business", "Cursor"], tip: "Pilot with 1 team for 4 weeks before org-wide rollout — measure PR cycle time delta." },
      { day: 69, title: "Internal Developer Advocacy", description: "Champion developer experience improvements within your organization.", topics: ["Advocacy strategies", "Executive buy-in", "ROI communication"], },
      { day: 70, title: "Phase 7 Review & DX Audit", description: "Conduct a developer experience audit for your organization.", topics: ["DX audit template", "Priority matrix", "Improvement plan"] },
    ],
  },
  {
    id: "security-compliance",
    number: 8,
    title: "Security & Compliance",
    subtitle: "Supply chain security, policy-as-code, shift-left security",
    days: [
      { day: 71, title: "Shift-Left Security", description: "Move security earlier in the development lifecycle.", topics: ["Security in CI/CD", "Pre-commit hooks", "IDE security"], tools: ["Snyk", "Semgrep", "Trivy"] },
      { day: 72, title: "Software Supply Chain Security", description: "Protect against supply chain attacks with SBOMs, signing, and provenance.", topics: ["SBOM", "Sigstore", "SLSA levels"], tools: ["Sigstore", "Cosign", "Syft"], resources: [{ label: "SLSA Framework", url: "https://slsa.dev" }] },
      { day: 73, title: "Container Security", description: "Scan and harden container images for production workloads.", topics: ["Image scanning", "Base image selection", "Runtime security"], tools: ["Trivy", "Snyk Container", "Falco"] },
      { day: 74, title: "Policy as Code", description: "Define and enforce organizational policies through code.", topics: ["OPA/Rego", "Kyverno", "Admission controllers"], tools: ["OPA", "Kyverno", "Gatekeeper"] },
      { day: 75, title: "Secret Management", description: "Never hardcode secrets — centralize and rotate them automatically.", topics: ["Secret scanning", "Rotation policies", "Zero-trust secrets"], tools: ["Vault", "AWS Secrets Manager", "1Password"] },
      { day: 76, title: "Identity & Access Management", description: "Implement least-privilege access across your platform.", topics: ["RBAC", "OIDC federation", "Just-in-time access"], tools: ["Teleport", "Boundary", "AWS IAM"] },
      { day: 77, title: "Compliance Automation", description: "Automate compliance checks and evidence collection.", topics: ["SOC2 automation", "Audit trails", "Continuous compliance"], tools: ["Drata", "Vanta", "Chef InSpec"] },
      { day: 78, title: "Network Security & Zero Trust", description: "Implement zero-trust networking for platform services.", topics: ["Service mesh", "mTLS", "Network policies"], tools: ["Istio", "Cilium", "Linkerd"] },
      { day: 79, title: "Security Champions Program", description: "Embed security expertise in every development team.", topics: ["Champion training", "Security guilds", "Threat modeling"], tip: "Every team should have at least one security champion." },
      { day: 80, title: "Phase 8 Review & Threat Model Exercise", description: "Conduct a threat modeling exercise for your platform.", topics: ["STRIDE model", "Attack surface", "Mitigation strategies"] },
    ],
  },
  {
    id: "scaling-culture",
    number: 9,
    title: "Scaling & Culture",
    subtitle: "Platform-as-a-product, adoption strategies, team structures",
    days: [
      { day: 81, title: "Scaling Platform Teams", description: "Grow your platform team without losing agility or developer trust.", topics: ["Team scaling", "Sub-teams", "Domain ownership"], },
      { day: 82, title: "Platform Adoption Strategies", description: "Drive adoption through incentives, not mandates.", topics: ["Voluntary adoption", "Migration strategies", "Success metrics"], tip: "The best platforms win developers over — they don't mandate compliance." },
      { day: 83, title: "Platform Champion Network", description: "Build a distributed network of champions who advocate, train, and feed back from inside every team.", topics: ["Champion charter", "Recognition & rewards", "Office hours & meetups", "Feedback loops"], tip: "Champions are not free labor — give them protected time and visible recognition." },
      { day: 84, title: "Tech Radar & ADRs — Governance That Scales", description: "Use a Tech Radar and Architecture Decision Records to make tech choices visible, traceable, and reversible.", topics: ["Tech Radar (Adopt/Trial/Assess/Hold)", "ADR templates", "Decision review cadence", "Standards vs. guidelines"], tools: ["ThoughtWorks Tech Radar", "adr-tools", "Backstage Tech Radar plugin"], resources: [{ label: "ThoughtWorks Tech Radar", url: "https://www.thoughtworks.com/radar" }, { label: "ADR GitHub", url: "https://adr.github.io" }] },
      { day: 85, title: "Migrations & Deprecations", description: "Handle large-scale migrations gracefully without breaking teams.", topics: ["Migration tooling", "Communication plans", "Backward compatibility"], tip: "Never deprecate without a clear migration path." },
      { day: 86, title: "Platform Metrics & KPIs", description: "Measure platform success beyond uptime.", topics: ["Adoption rates", "Developer satisfaction", "Time-to-production"], },
      { day: 87, title: "Stakeholder Management", description: "Communicate platform value to executives, PMs, and engineering leaders.", topics: ["Executive reporting", "ROI narratives", "Roadmap alignment"], },
      { day: 88, title: "Platform Engineering Culture", description: "Build a culture of empathy, collaboration, and continuous improvement.", topics: ["Empathy-driven engineering", "Feedback culture", "Psychological safety"], },
      { day: 89, title: "Open Source & Inner Source", description: "Leverage open source and inner source practices for platform development.", topics: ["InnerSource patterns", "Contributing guidelines", "Community governance"], resources: [{ label: "InnerSource Commons", url: "https://innersourcecommons.org" }] },
      { day: 90, title: "Phase 9 Review & Strategy Document", description: "Write a platform strategy document for your organization.", topics: ["Strategy template", "Vision statement", "Roadmap exercise"] },
    ],
  },
  {
    id: "advanced-career",
    number: 10,
    title: "Advanced Patterns & Career",
    subtitle: "Advanced patterns, career paths, building your brand in platform engineering",
    days: [
      { day: 91, title: "AI-Assisted Test Generation", description: "Use LLMs to generate unit, integration, and E2E tests — and to keep them green as code evolves.", topics: ["LLM test generation", "Self-healing tests", "Coverage gaps as prompts", "Human-in-the-loop review"], tools: ["GitHub Copilot", "Qodo", "Diffblue", "Playwright + LLM"], tip: "AI-generated tests are a starting point — always review for false confidence." },
      { day: 92, title: "FinOps & Cloud Cost Management for Platforms", description: "Embed cost visibility and optimization into your platform from day one.", topics: ["Cost attribution per team", "Showback vs chargeback", "Spot instances & right-sizing"], resources: [{ label: "FinOps Foundation", url: "https://www.finops.org" }] },
      { day: 93, title: "Predictive Incident Detection (AIOps)", description: "Move from reactive alerts to predictive incident detection using anomaly detection, log clustering, and ML-driven correlation.", topics: ["Anomaly detection", "Log clustering & noise reduction", "Predictive alerting", "Incident auto-triage"], tools: ["Datadog Watchdog", "Dynatrace Intelligence", "New Relic AI", "Grafana Cloud AI Tools"], tip: "Start with a single noisy alert — let AI cluster it before tuning thresholds." },
      { day: 94, title: "Emerging Trends in Platform Engineering", description: "AI-powered platforms, platform-as-code, and what's next.", topics: ["AI in platforms", "Platform-as-code", "Serverless platforms"], },
      { day: 95, title: "Building Your Personal Brand", description: "Share your platform engineering knowledge through writing, speaking, and community.", topics: ["Technical blogging", "Conference speaking", "Open source contributions"], tip: "Start with a blog post about a problem you solved." },
      { day: 96, title: "Career Paths in Platform Engineering", description: "Explore career trajectories from IC to staff engineer to VP of Platform.", topics: ["IC track", "Management track", "Architect roles"], },
      { day: 97, title: "Interview Prep for Platform Roles", description: "Prepare for platform engineering interviews with key topics and questions.", topics: ["System design", "Technical depth", "Leadership scenarios"], },
      { day: 98, title: "Building a Platform Engineering Community", description: "Start or join a community of practice around platform engineering.", topics: ["Meetup organization", "Online communities", "Knowledge sharing"], resources: [{ label: "Platform Engineering Community", url: "https://platformengineering.org" }] },
      { day: 99, title: "Your Platform Engineering Manifesto", description: "Write your own manifesto — what you believe about building great platforms.", topics: ["Personal principles", "Value statements", "Commitments"], },
      { day: 100, title: "Graduation & Next Steps", description: "Celebrate your journey and plan your next moves in platform engineering.", topics: ["Reflection", "Goal setting", "Community contribution"], tip: "Share your 100-day journey — inspire the next person to start theirs." },
    ],
  },
];
