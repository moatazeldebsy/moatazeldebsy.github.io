import {
  Rocket,
  TestTube2,
  Cloud,
  ShieldCheck,
  Activity,
  Scale,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export interface CapabilityPillar {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  /** Tailwind color token suffix used for accent (e.g. "sky", "emerald"). */
  color: string;
  bullets: string[];
  /** Phase number on the curriculum to deep-link to. */
  phase: number;
}

export const operatingModel = {
  principles: [
    "Platform-as-a-Product",
    "Thinnest Viable Platform",
    "Golden Paths",
    "Sociotechnical Design",
    "Secure by Default",
  ],
  targets: [
    "DevEx score ≥ 7 / 10",
    "PR cycle time < 1 day",
    "MTTR −40%",
    "Cloud cost −15%",
    "Change failure rate < 15%",
  ],
};

export const platformInterfaces = [
  { label: "IDP Portal (Backstage)", phase: 2 },
  { label: "APIs & CLIs", phase: 3 },
  { label: "Golden Paths", phase: 3 },
  { label: "Self-Service", phase: 3 },
  { label: "Documentation", phase: 7 },
];

export const capabilityPillars: CapabilityPillar[] = [
  {
    id: "devex",
    number: "01",
    title: "DevEx & Self-Service",
    subtitle: "Frictionless paths from idea → production",
    icon: Rocket,
    color: "sky",
    bullets: [
      "Backstage IDP & service catalog",
      "Templates & golden paths",
      "DORA + DevEx surveys",
      "Onboarding < 1 day",
    ],
    phase: 7,
  },
  {
    id: "qa",
    number: "02",
    title: "QA Platform & Quality",
    subtitle: "Quality engineered into the platform",
    icon: TestTube2,
    color: "emerald",
    bullets: [
      "Playwright / Jest scaffolds",
      "Contract testing (Pact)",
      "Test account self-service API",
      "Quality gates in CI",
    ],
    phase: 4,
  },
  {
    id: "cloud",
    number: "03",
    title: "Cloud Infra & FinOps",
    subtitle: "Reliable, cost-aware infrastructure",
    icon: Cloud,
    color: "teal",
    bullets: [
      "Terraform / Crossplane modules",
      "Infracost in PR",
      "Cost showback & budgets",
      "Drift detection",
    ],
    phase: 5,
  },
  {
    id: "security",
    number: "04",
    title: "Security (DevSecOps)",
    subtitle: "Shift-left, secure by default",
    icon: ShieldCheck,
    color: "rose",
    bullets: [
      "SBOM & supply-chain (SLSA)",
      "Policy as Code (OPA)",
      "Secrets management",
      "Security champions network",
    ],
    phase: 8,
  },
  {
    id: "observability",
    number: "05",
    title: "Observability & Reliability",
    subtitle: "See, measure, improve",
    icon: Activity,
    color: "amber",
    bullets: [
      "OpenTelemetry standard",
      "SLOs & error budgets",
      "Incident response & postmortems",
      "Chaos & resilience testing",
    ],
    phase: 6,
  },
  {
    id: "governance",
    number: "06",
    title: "Platform Governance",
    subtitle: "Autonomy within guardrails",
    icon: Scale,
    color: "violet",
    bullets: [
      "Tech Radar & ADRs",
      "Platform Champion network",
      "Exec sponsorship & ROI briefings",
      "Scorecards & maturity model",
    ],
    phase: 9,
  },
  {
    id: "ai",
    number: "07",
    title: "AI & Intelligent Platform",
    subtitle: "Crawl → Walk → Run",
    icon: Sparkles,
    color: "fuchsia",
    bullets: [
      "Copilot rollout & guardrails",
      "AI-assisted test generation",
      "Predictive incident detection",
      "LLM-powered docs & search",
    ],
    phase: 10,
  },
];

export const infrastructureStack = [
  "AWS",
  "GitHub",
  "Kubernetes",
  "Terraform",
  "Backstage",
  "Datadog",
  "OpenTelemetry",
  "OPA",
  "ArgoCD",
  "Copilot",
];
