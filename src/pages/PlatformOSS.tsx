import { Link } from "react-router-dom";
import { useEffect, useState, useCallback } from "react";
import {
  ArrowLeft,
  Star,
  Github,
  MessageSquare,
  Bug,
  Bot,
  Rocket,
  GitBranch,
  Cloud,
  Activity,
  DollarSign,
  ShieldCheck,
  Layers,
  Network,
  AlertTriangle,
  Workflow,
  Wrench,
  BookOpen,
  Package,
  CheckCircle2,
  Loader2,
  Sparkles,
  Terminal,
  Globe,
  KeyRound,
  Smartphone,
  X,
  Maximize2,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CodeBlock from "@/components/hub/CodeBlock";
import ScreenshotGallery from "@/components/platform/ScreenshotGallery";
import platformArchitecture from "@/assets/platform-architecture.webp";
import awsArchitecture from "@/assets/aws-architecture.webp";
import interactionFlows from "@/assets/interaction-flows.webp";
import idpTeaser from "@/assets/idp-platform-teaser-16x9.mp4";
import teaserPoster from "@/assets/idp-teaser-poster.jpg";

const REPO_URL = "https://github.com/moatazeldebsy/backstage-platform-template";
const ISSUES_URL = `${REPO_URL}/issues`;
const DISCUSSIONS_URL = `${REPO_URL}/discussions`;
const DOCS_URL = "https://moatazeldebsy.github.io/backstage-platform-template/";
const PLATFORM_PLANES_IMAGE = "https://raw.githubusercontent.com/moatazeldebsy/backstage-platform-template/main/docs/assets/platform-planes.png";

const problems = [
  {
    icon: AlertTriangle,
    title: "Cognitive overload",
    desc: "Engineers juggle Terraform, Kubernetes, CI/CD, observability and security on every change.",
  },
  {
    icon: Workflow,
    title: "Snowflake services",
    desc: "Each team wires pipelines and infra differently. No reuse, painful audits, slow onboarding.",
  },
  {
    icon: Activity,
    title: "Slow path to prod",
    desc: "Days or weeks from idea to a running service with health checks, dashboards and on-call.",
  },
];

const capabilities = [
  { icon: Package, title: "Developer portal", desc: "Backstage v1.56.2 with software catalog, TechDocs, Tech Radar (92 entries), an Engineering Intelligence dashboard and custom scaffolder actions." },
  { icon: Activity, title: "Engineering Intelligence", desc: "A new /engineering-intelligence page and /api/engineering-intelligence/* API that scores 7 dimensions (Platform, Developer Experience, Quality, Reliability, AI Engineering, Security, FinOps) with evidence and source timestamps, maps them onto a 5-level maturity model (Ad Hoc → Standardised → Platform Enabled → AI Enabled → Autonomous), and feeds an AI Advisor with recommendations. Ships with scripts/verify-engineering-intelligence.sh (ADR-0006)." },
  { icon: Workflow, title: "60 scaffold templates", desc: "12 blessed golden-path templates plus 48 more covering services, infrastructure, QA, mobile, AI/ML and observability — including the LangGraph agent template (plan → select_tools → act → reflect → respond) that consumes the platform's 8 MCP servers via langchain-mcp-adapters instead of re-implementing tools. Adding one is a single line in backstage/catalog/all-templates.yaml." },
  { icon: Sparkles, title: "Agentic Development Platform (ADP)", desc: "Opt-in agent layer on top of the AI/ML stack — dev-workflow agents (scaffold, code, test, review) and ops agents (cost, incidents, security), all gated by a human-in-the-loop approval layer with its own /approvals UI before any mutating action. Enable with ./scripts/bootstrap-ai.sh --adp." },
  { icon: Cloud, title: "Single-region, multi-AZ AWS", desc: "A deliberately simpler production topology on EKS 1.35 across three availability zones, with the control plane set to upgrade at end of standard support instead of sliding into billed extended support. The golden-path chart spreads replicas across zones by default, while medium and large profiles add highly available Backstage, ArgoCD with Redis Sentinel, and Grafana backed by Multi-AZ Postgres (ADR-0009)." },
  { icon: ShieldCheck, title: "AWS architecture re-review", desc: "Five hardening passes closed the gaps a re-review found: Crossplane now explicitly denies the platform's own S3 / RDS / DynamoDB / SQS names so a free-form claim can't adopt the Backstage database, catalog identity comes only from the GitHub org, unauthenticated UIs (KAgent UI, MLflow, Langfuse, Argo Workflows) moved to an internal ALB, platform pods moved off spot onto an on-demand NodePool, KAgent runs on RDS, Velero covers every namespace with backup-failure alerts, and EKS audit logs, VPC flow logs and cost alerts that actually reach Slack close the loop. Recovery is a documented Regional Rebuild runbook: rebuild from IaC in another region." },
  { icon: DollarSign, title: "Cost-aware AWS profiles", desc: "Bootstrap with --profile small, medium or large. Non-production environments use diversified spot capacity, platform UIs share one ALB instead of creating one per service, and optional VPC endpoints, database capacity and high-availability controls scale with the selected profile." },
  { icon: Smartphone, title: "Mobile platform", desc: "7 mobile golden-path templates (Android, iOS, Flutter, SDK, Code Signing, App Store Deploy, Device Farm), a rendered mobile scorecard (5 checks / 9 facts), plus provider-agnostic device farms and cloud browser grids — Local Emulator, BrowserStack, Sauce Labs or LambdaTest, each with its own credential keys." },
  { icon: Bug, title: "19 QA testing templates", desc: "Playwright E2E, k6 Performance, Pact Contract, Newman API, ZAP DAST, Datadog Synthetic, Visual Regression, Accessibility (axe), BDD Cucumber, Appium and Mobilewright Mobile, Chaos Mesh, Stryker Mutation, Testcontainers Integration, DeepEval LLM Eval, Unit, Component, IaC and Flutter Integration — plus an enable-contract-testing template for MCP-driven contract gates." },
  { icon: Bot, title: "Agentic E2E test runner", desc: "A Claude QA agent drives the real Backstage portal — it signs in, opens the catalog and verifies outcomes instead of asserting on selectors. Configured at the repo root with e2e + @e2e-dev/web, it starts portal-local Backstage through Docker Compose, reuses an instance that is already up and keeps its artifacts under .e2e/. Ships with a smoke test and a catalog-discovery test; run it with npm run test:e2e." },
  { icon: Layers, title: "Team isolation", desc: "Per-team namespace with quota, LimitRange, NetworkPolicy and an ArgoCD AppProject, plus a per-team SecretStore, Grafana folder and Kyverno-injected idp:team cost tags." },
  { icon: Cloud, title: "Crossplane self-serve infrastructure", desc: "Developers request per-service S3 buckets, RDS databases, DynamoDB tables, MSK topics and SQS queues through five scaffolder templates. Claims live in Git, register their Resource entity in the catalog, and are reconciled by ArgoCD through least-privilege IRSA providers." },
  { icon: Sparkles, title: "AI/ML platform", desc: "KAgent agents on Claude + OpenAI GPT-4o (incl. a contract-assistant agent enabled by default), MLflow tracking with an in-portal MLflow page in Backstage, Model Serving API (Ollama / vLLM), Prompt Lifecycle Management, Argo Workflows for ML pipelines, an AI scorecard and cost attribution. AI/ML surfaces hide themselves in Backstage when the AI stack isn't installed." },
  { icon: Layers, title: "Eight MCP servers", desc: "IDP, QA, Contract, GitHub, Cost, ArgoCD, Incident and Security MCP servers expose platform actions to agents and IDE assistants — all wired into Backstage, and listed in the catalog next to the KAgent agents that use them, with eight role-based Claude platform skills shipped in the repo." },
  { icon: Network, title: "AI Gateway — one door for tools and models", desc: "All MCP tool traffic and model calls route through a single AI Gateway (agentgateway v1.5.0, ~9 MiB). One ai-gateway toolserver replaces eight per-server registrations, with shared telemetry (mcp_tool_calls_total with outcome labels), a Prometheus ServiceMonitor, failOpen so an absent ADP-only target never kills a session, and no internet-facing ALBs on the MCP servers. Admin console at ai-gateway.idp.local; --skip-gateway falls back to direct MCP connections (ADR-0007)." },
  { icon: KeyRound, title: "LiteLLM — multi-provider model backend", desc: "Anthropic and Amazon Bedrock behind one endpoint, with virtual keys and monthly budgets. Every agent and scaffolded LLM app calls models with its own key (ADR-0010), and spend per service shows up in Grafana, on the entity page and on the LiteLLM Spend page in Backstage. Installed by default locally as well as on AWS, because every AI Gateway model entry resolves through it — opt out with --skip-litellm (ADR-0008)." },
  { icon: Activity, title: "LLM observability (Langfuse)", desc: "An AI Observability page in Backstage backed by Langfuse — prompt/completion, token counts, cost and latency for every KAgent run and every tool call across all 8 MCP servers, plus versioned agent prompts with a CI drift gate. Installed by default in local bootstrap (prints the admin login when done) and on AWS (RDS + S3, IRSA-scoped) — opt out with --skip-langfuse." },
  { icon: CheckCircle2, title: "Agent approvals, consent and verified identity", desc: "Every mutating agent action stops at an approval gate — an approval-service plus an agent_approvals Postgres table back a /approvals queue in Backstage. Approvals are risk-tiered and single-use: a provisioning agent can turn a plain request into the right Crossplane template with its cost, then wait for a teammate to approve before it opens the PR. A consent/delegation gate goes further: the user an agent acts for is verified server-side through Backstage's identity route instead of being trusted from a browser header, and mutating MCP tools check that the user actually consented to that agent acting for them." },
  { icon: ShieldCheck, title: "Compliance watcher", desc: "Catalog-state-driven watcher that notices when a scorecard check flips from passing to failing and tells the owning team — a Slack message plus a Jira ticket, on a configurable refresh interval, so quality regressions surface without anyone opening a dashboard." },


  { icon: Globe, title: "RAG AI Search", desc: "Semantic search over TechDocs and platform knowledge via Voyage AI embeddings, surfaced as an AI Assistant and AI Search inside the Backstage portal." },
  { icon: CheckCircle2, title: "Contract testing gates", desc: "Services expose /openapi.json; an AI agent auto-discovers, generates and runs contract tests, and an ArgoCD PreSync gate blocks breaking API changes from deploying." },
  { icon: ShieldCheck, title: "Shift-left quality programme", desc: "Bronze / Silver / Gold scorecard with 19 checks in Backstage Tech Insights + Grafana, now driven by one shared @internal/scorecard-core predicate package so the entity tab and the Tech Insights retriever can no longer drift. Plus a separate mobile scorecard (5 checks / 9 facts), PR gates for coverage ≥ 70%, vuln scan and static analysis, and an AI Scorecard for AI-Native services." },
  { icon: GitBranch, title: "Golden paths, previews and GitOps", desc: "One reusable Helm chart gives every service health checks, metrics, RBAC, a PodDisruptionBudget and default zone spreading, with optional Argo Rollouts. Label-driven pull requests can create preview environments, while ArgoCD owns service and team-namespace delivery." },
  { icon: Activity, title: "Observability, DORA + Datadog", desc: "Prometheus + Grafana locally, CloudWatch + Grafana on AWS, Loki + Tempo, PagerDuty and Sloth SLOs — including tool-call availability objectives for all 8 MCP servers. Backstage exposes Prometheus metrics on :9464, while per-team Slack routing, DORA, OpenCost and Datadog make ownership and impact visible." },
  { icon: KeyRound, title: "Hardened security posture", desc: "Dependabot alerts are patched as they land — Backstage is on 1.56.2, with patched overrides for the alerts with no upstream fix (fflate, browserslist, @graphql-tools/utils under mockttp). Security Hub aggregator + GuardDuty + CloudTrail org trail + WAF + Shield Advanced, real identity on AWS (guest auth removed, ADR-0004; catalog users and groups can no longer self-declare, RAG search requires auth), and coverage, vuln scan and static analysis gates on every PR." },
  { icon: AlertTriangle, title: "Incident management", desc: "Durable incident state backed by GitHub issues as the source of truth (survives router restarts, no duplicate issues), one unified severity vocabulary, an Incidents page plus a per-entity Incidents tab in Backstage, and automatic postmortem drafting — an incident:needs-postmortem label triggers a workflow that opens a deterministic draft PR, with a 48h SLA nudge. Local Kind clusters no longer file incidents or postmortem PRs: the unscrapeable control-plane targets behind that noise are disabled locally." },
  { icon: Rocket, title: "Configurable progressive delivery", desc: "The golden-path Helm chart now ships both canary and blue-green rollout strategies with per-service analysis thresholds, validated by values.schema.json — pick your delivery model per service instead of inheriting one." },
  { icon: Sparkles, title: "Self-hosted model serving", desc: "A real Ollama deployment (no more mislabelled mock) plus a documented vLLM path and a mock backend for CI — three interchangeable serving modes for agents and the AI Assistant, recorded in ADR-0005." },
  { icon: Workflow, title: "Argo Workflows ML & eval pipelines", desc: "Argo Workflows drives the ML training and LLM-eval pipelines, including a weekly in-cluster eval run with an 80% pass gate, with an automatic Kubernetes Job fallback when the CRD isn't present (ADR-0001)." },
  { icon: Activity, title: "Claude Metrics", desc: "Claude Code adoption, sessions, lines of code, cost and tool acceptance on a /claude-metrics page in Backstage, visible to engineering managers and platform admins. Locally it reads Claude Code's own OpenTelemetry metrics, so it needs no admin API key." },
  { icon: ShieldCheck, title: "Signed quality evidence", desc: "CI signs every platform and service image with Cosign and attests whether tests and the coverage gate passed and how many critical vulnerabilities remain. On AWS, a Kyverno policy checks that evidence on admission, currently in audit mode." },
  { icon: Wrench, title: "Guided installer", desc: "scripts/prereqs.sh checks your machine or AWS account, installs what is missing, and recommends a sizing profile with an estimated monthly AWS cost before anything is created." },
  { icon: Layers, title: "Type-aware entity tabs", desc: "Backstage entity tabs are filtered by annotation, so mobile SDKs, Terraform modules and test suites no longer show empty Kubernetes, DORA, on-call or SLO panels — 11 custom tabs, each shown only where it applies." },
  { icon: DollarSign, title: "AI/ML opt-in on AWS", desc: "--with-ai / --adp now gate the AWS infrastructure itself (RDS instance + two S3 buckets), not just the workloads — matching local behaviour and cutting the baseline AWS bill when you don't need the agent stack. MCP, agent-event-router and approval-service releases are all owned by ArgoCD via GitOps." },
];


const goldenPath = [
  { step: "1", title: "Scaffold a service", desc: "Pick a template in Backstage — repo, Helm values and CI are generated for you." },
  { step: "2", title: "CI runs", desc: "GitHub Actions runs tests, builds the image and pushes to the registry." },
  { step: "3", title: "Deploy & observe", desc: "ArgoCD deploys to Kind or EKS; Backstage shows health, metrics and TechDocs." },
];

const techStack: { category: string; tools: string[] }[] = [
  { category: "Developer portal", tools: ["Backstage v1.56.2", "TechDocs", "Tech Radar (92 entries)", "Engineering Intelligence dashboard", "Claude Metrics", "Custom scaffolder actions"] },
  { category: "Kubernetes", tools: ["Kind 1.33.1", "EKS 1.35", "EKS upgrade policy: STANDARD", "nginx ingress", "AWS Load Balancer Controller", "Karpenter 1.14.1 (v1 API)", "On-demand platform NodePool", "Spot for services", "Zone topology spreading", "HPA + PDB"] },
  { category: "GitOps & CI/CD", tools: ["GitHub Actions", "ArgoCD v3.4", "Argo Rollouts (canary + blue-green)", "PR preview environments", "ArgoCD-owned team namespaces", "Helm 3/4", "values.schema.json validation", "ECR"] },
  { category: "Infrastructure as Code", tools: ["Terraform ≥ 1.5 (CI 1.10.5)", "Crossplane", "VPC across 3 AZs", "EKS", "IAM (OIDC + IRSA)", "RDS Multi-AZ", "S3", "MSK", "DynamoDB", "SQS", "Secrets Manager", "Shared ALB", "Spot nodes", "CloudFront + WAF + Shield"] },
  { category: "Observability", tools: ["Prometheus (24h local retention)", "Grafana on Postgres", "Loki", "Tempo", "Langfuse (LLM traces)", "Sloth SLOs", "MCP tool-call SLOs", "PagerDuty", "Per-team Slack routing", "Incident store (GitHub issues)", "CloudWatch", "Datadog Agent + dd-trace APM", "DORA + DevEx exporter", "OpenCost"] },
  { category: "Security & compliance", tools: ["Security Hub aggregator", "GuardDuty", "CloudTrail org trail", "WAF + Shield Advanced", "EKS audit + VPC flow logs", "Kyverno", "Cosign signatures + quality evidence", "Gatekeeper cost tags", "IRSA", "Crossplane explicit Deny on platform names", "Internal ALB for unauthenticated UIs", "Velero (every namespace) + backup alerts", "GitHub Org Teams identity", "Compliance watcher (Slack + Jira)", "Consent & delegation gate"] },
  { category: "AI / ML & agents", tools: ["AI Gateway (agentgateway v1.5.0)", "LiteLLM (multi-provider + virtual keys)", "KAgent", "LangGraph", "langchain-mcp-adapters", "Anthropic Claude", "Amazon Bedrock", "OpenAI GPT-4o", "Ollama / vLLM self-hosted", "MLflow", "Argo Workflows (ML + LLM eval)", "Agentic Development Platform (ADP)", "Approval service (HiTL)", "agent-event-router", "IDP MCP", "QA MCP", "Contract MCP", "GitHub MCP", "Cost MCP", "ArgoCD MCP", "Incident MCP", "Security MCP", "Langfuse", "Voyage AI Search", "RAG over TechDocs"] },
  { category: "QA tooling", tools: ["Playwright", "k6", "Pact", "Newman", "ZAP", "Datadog Synthetic", "Visual Regression", "Accessibility (axe)", "Cucumber", "Appium", "Mobilewright", "Chaos Mesh", "Stryker", "Testcontainers", "DeepEval", "Unit", "Component", "IaC", "Flutter Integration", "Agentic E2E runner (e2e + Claude)", "Flaky-test exporter", "Bronze / Silver / Gold scorecard"] },
  { category: "Mobile", tools: ["Android", "iOS", "Flutter", "Mobile SDK", "Code Signing", "App Store Deploy", "Device Farm (provider-agnostic)", "Appium", "Local Emulator", "BrowserStack", "Sauce Labs", "LambdaTest"] },
];


const CHANGELOG_URL = "https://raw.githubusercontent.com/moatazeldebsy/backstage-platform-template/main/CHANGELOG.md";

type Roadmap = {
  shipped: string[];
  inProgress: string[];
  planned: string[];
};

// Snapshot of https://github.com/users/moatazeldebsy/projects/5 taken 2026-12-25.
const roadmap: Roadmap = {
  shipped: [
    "DORA metrics Backstage homepage widget",
    "Fix YOUR_DISPLAY_NAME hardcoded in catalog-info.yaml",
    "Correct README template count (says 16/19, only 7 exist)",
    "Add SECURITY.md",
    "Add Dependabot config for Actions, npm, and Go",
    "Verify all Phase 1-4 shipped items exist on disk",
    "Fix setup.sh YOUR_ORG/YOUR_REPO substitution in docs",
    "Add demo GIF/screenshot to README",
    "Deploy MkDocs to GitHub Pages",
    "Add Trivy + Cosign vulnerability scanning to CI",
    "Publish compatibility matrix (Backstage, K8s, Helm versions)",
    "Add semantic versioning and CHANGELOG.md",
    "Add SLO definitions (Sloth) for hello-service",
    "Add add-secret and rds-database Backstage templates",
    "Enable GitHub org auto-discovery in Backstage catalog",
    "ArgoCD app-of-apps for staging environment",
    "ArgoCD app-of-apps for production environment",
    "Multi-env update-image-tag CI step",
    "Namespace isolation for staging and prod environments",
    "Add ai-agent-service Backstage template",
    "Add model-serving-api Backstage template",
    "Add ml-training-job Backstage template",
    "Add mlflow-experiment Backstage template",
    "Surface Trivy scan results in Backstage catalog",
    "External Secrets Operator full reconciliation loop",
    "Platform CLI (platformctl)",
    "ECR repository provisioner scaffolder action (idp:provision-ecr)",
    "Namespace provisioner scaffolder action (idp:create-namespace)",
    "Network policies cluster-wide (default-deny)",
    "Ephemeral PR preview environments",
    "Platform API (FastAPI) for programmatic service creation",
    "Backstage security posture plugin",
    "Fix ruby-service skeleton: Prometheus::Client::Formatter removed from gem",
    "Namespace provisioner scaffolder action (idp:create-namespace)",
    "Network policies cluster-wide (default-deny)",
    "Enable HPA by default in service-template Helm chart",
    "ArgoCD AppProject per team",
    "TLS on all ingresses",
    "Backstage guest auth still enabled despite auth.environment: production",
    "PostgreSQL SSL strict mode",
    "K8s API TLS verification",
    "Pin Backstage image tag off :latest",
    "Secret scanning in CI",
    "SAST scanning in CI (CodeQL/Semgrep)",
    "Pin GitHub Actions to commit SHAs",
    "Backstage HA: scale to 3+ replicas + PodDisruptionBudget",
    "ArgoCD HA mode (replicaCount >= 3)",
    "PodDisruptionBudgets for platform components",
    "Enable multi-AZ NAT gateway by default",
    "Rate limiting on Backstage",
    "Catalog permission policies: restrict writes to team owners",
    "GitOps-driven namespace provisioning",
    "Log aggregation (Loki)",
    "PagerDuty escalation",
    "Per-team Slack alert routing",
    "Backstage + ArgoCD ServiceMonitors",
    "Upgrade RDS instance class + enable Multi-AZ by default",
    "Upgrade EKS node types",
    "Cluster backup with Velero",
    "Extend RDS backup retention to 30 days",
    "Integration tests for all scaffold action modules",
    "Test coverage threshold in CI",
    "Bedrock ModelConfig for KAgent",
    "Bedrock Knowledge Base (replace pgvector RAG)",
    "Bedrock Guardrails",
    "idp:bedrock-generate scaffolder action",
    "Bedrock Agents with Action Groups",
    "Event-driven auto-remediation via Bedrock",
    "Bedrock Inline Agent for IaC plan review",
    "Bedrock Flows for multi-step workflows",
    "Bedrock multi-agent supervisor",
    "Bedrock Model Evaluation",
    "Sprint 5: incident-mcp-server + incident-agent + notification-mcp-server",
    "Sprint 6: RAG expansion + hallucination detection + Ollama ModelConfig + A2A delegation",
    "Sprint 7: security-mcp-server + security-agent + onboarding-agent",
    "Sprint 8: HiTL approval workflow (ApprovalRequest CRD) + Policy-as-Prompt",
    "Sprint 9: Agent regression test suite + A/B prompt testing",
    "Sprint 10: Slack bot + IDE plugin (VS Code)",
    "AI/ML platform: GPU node group + LimitRange for ml-platform namespace",
    "Register Resource:claude-api catalog entity (LLM gateway)",
    "Secret rotation template",
    "Cilium Cluster Mesh",
  ],
  inProgress: [
    "Flaky-test exporter and QA KPI dashboard accuracy",
    "OpenCost cost dashboards",
    "AI Search (Voyage) + IDP Assistant (A2A)",
    "Engineering Intelligence phases 13+ — deeper integrations and advisor automation",
    "Reconciling the three historical scorecard implementations across live services",
    "Day-2 runbooks (Regional Rebuild, Kind node IP mismatch and more)",
  ],
  planned: [
    "Environment promotion Backstage scaffolder template",
    "Chaos engineering integration (Chaos Mesh)",
    "ArgoCD RBAC per team",
    "Disaster recovery runbook",
    "No TLS on Backstage or ArgoCD — all ingresses serve plain HTTP",
    "CSP connect-src allows any origin; upgrade-insecure-requests is off",
    "Upgrade node-forge once a fix for GHSA-86w9-cpqp-85rv is released",
  ],
};


// Parse the [Unreleased] section of a Keep-a-Changelog file into roadmap buckets.
function parseChangelog(md: string): Roadmap | null {
  const unreleasedMatch = md.match(/##\s*\[Unreleased\][\s\S]*?(?=\n##\s*\[|\n---)/);
  if (!unreleasedMatch) return null;
  const block = unreleasedMatch[0];

  const extractSection = (heading: string): string[] => {
    const re = new RegExp(`###\\s*${heading}([\\s\\S]*?)(?=\\n###\\s|$)`, "i");
    const m = block.match(re);
    if (!m) return [];
    return m[1]
      .split("\n")
      .filter((l) => /^\s*-\s+/.test(l))
      .map((l) =>
        l
          .replace(/^\s*-\s+/, "")
          .replace(/`([^`]+)`/g, "$1")
          .replace(/\*\*([^*]+)\*\*/g, "$1")
          .trim()
      )
      .map((l) => {
        // Take the human-readable part before " — " or " - " when the line starts with a file path.
        const dashIdx = l.search(/\s[—-]\s/);
        if (dashIdx > 0 && /[\/.]/.test(l.slice(0, dashIdx))) {
          return l.slice(dashIdx).replace(/^\s[—-]\s/, "").trim();
        }
        return l;
      })
      .filter((l) => l.length > 0 && l.length < 200);
  };

  return {
    shipped: extractSection("Added").slice(0, 8),
    inProgress: extractSection("Fixed").slice(0, 6),
    planned: extractSection("Planned").slice(0, 8),
  };
}

const quickStart = `# 1. Click "Use this template" on GitHub, then clone your new repo
git clone https://github.com/YOUR_ORG/YOUR_REPO.git && cd YOUR_REPO

# Optional: check your machine and get a sizing recommendation
./scripts/prereqs.sh --check
./scripts/prereqs.sh --recommend

# 2. Run the one script you need — it does everything else for you
./scripts/setup.sh
# personalises placeholders, then asks "local or AWS" and runs the installer:
#   local -> bootstrap-local.sh   (Kind cluster + platform, ~15-20 min)
#            answer Y to "Start Backstage now?" (~2 min)
#   aws   -> bootstrap.sh         (Terraform -> EKS core platform, ~45-60 min)

# Don't run bootstrap-local.sh again afterwards — setup.sh already did.
# 3. Open the portal
open http://backstage.idp.local`;

const aiBootstrap = `# Optional — AI/ML stack (run after the core setup)
# Requires ANTHROPIC_API_KEY in local/.env
# LiteLLM and Langfuse are both installed by default now — the AI Gateway
# resolves every model entry through LiteLLM, so it can't start without it.
./scripts/bootstrap-ai.sh                    # AI Gateway + LiteLLM + KAgent + MLflow + 8 MCP servers (~5 min)
./scripts/bootstrap-ai.sh --adp              # + Agentic Development Platform (HiTL + consent gate)
./scripts/bootstrap-ai.sh --aws              # install the stack on EKS
./scripts/bootstrap-ai.sh --skip-mlflow      # skip MLflow
./scripts/bootstrap-ai.sh --skip-litellm     # skip LiteLLM (a placeholder key keeps the gateway serving tools)
./scripts/bootstrap-ai.sh --skip-langfuse    # skip Langfuse LLM observability
./scripts/bootstrap-ai.sh --skip-argo-workflows  # skip Argo Workflows ML/eval pipelines
./scripts/bootstrap-ai.sh --skip-gateway     # bypass the AI Gateway, talk to MCP servers directly
./scripts/bootstrap-ai.sh --agents contract-assistant  # pick KAgent agents individually
./scripts/bootstrap-ai.sh --destroy          # remove AI/ML stack only`;



const awsBootstrap = `# Bootstrap on AWS (EKS) — one region across three AZs
cp terraform/terraform.tfvars.example terraform/terraform.tfvars
# Edit terraform.tfvars — set github_org, aws_region, cluster_name
./scripts/prereqs.sh --recommend --target aws   # sizing profile + estimated monthly cost
./scripts/verify-secrets.sh   # confirm credentials/secrets are in place
./scripts/bootstrap.sh --profile small   # lean development environment
./scripts/bootstrap.sh --profile medium  # Multi-AZ data + HA platform services
./scripts/bootstrap.sh --profile large   # larger HA production profile

# Add AI/ML after the core platform is ready
./scripts/bootstrap-ai.sh --aws
./scripts/bootstrap-ai.sh --aws --adp`;

const idpCli = `# Build the idp CLI once (also done by setup.sh)
make cli-build   # → ./bin/idp

# Scaffold a service — nodejs | python | go
idp scaffold service --name payments-api --type nodejs
idp scaffold service --name payments-api --type python --local \\
  --owner payments-team --cost-center CC-1234   # labels the pipeline's Gatekeeper policy requires

# Scaffold a QA test suite — 20+ types available
idp scaffold test-suite --name payments-e2e   --type playwright    --service payments-api
idp scaffold test-suite --name payments-load  --type k6            --service payments-api --vus 50 --duration 5m
idp scaffold test-suite --name payments-a11y  --type accessibility --service payments-api --wcag wcag21aa
idp scaffold test-suite --help   # list all types

# Day-2: check the agent plane and ask it questions
idp mcp status   # probes the AI Gateway, LiteLLM and all MCP + ADP servers
idp ai "which services are missing SLOs?"   # attributed when IDP_BACKSTAGE_USER_TOKEN is set`;


const compatibility: { component: string; version: string }[] = [
  { component: "Backstage", version: "v1.56.2" },
  { component: "Kubernetes", version: "1.35 (EKS) · 1.33.1 (Kind)" },
  { component: "Helm", version: "3.x / 4.x" },
  { component: "Kind", version: "≥ 0.27" },
  { component: "ArgoCD", version: "v3.4 (chart 9.5.13)" },
  { component: "Terraform", version: "≥ 1.5 (CI pins 1.10.5)" },
  { component: "Go (hello-service)", version: "1.26" },
  { component: "Node.js", version: "22 or 24 (CI on 24 · MCP servers on Node 20)" },
  { component: "Local machine", version: "13 GB Docker for core · 16 GB with AI/ML" },
  { component: "AWS topology", version: "Single region · 3 AZs · small / medium / large profiles" },
];

const localServices: { name: string; url: string; creds: string }[] = [
  { name: "Backstage", url: "http://backstage.idp.local", creds: "guest mode" },
  { name: "hello-service", url: "http://hello-service.idp.local", creds: "—" },
  { name: "Grafana", url: "http://grafana.idp.local", creds: "admin / admin" },
  { name: "ArgoCD", url: "http://argocd.idp.local", creds: "admin / (secret)" },
  { name: "Prometheus", url: "http://prometheus.idp.local", creds: "—" },
  { name: "OpenCost", url: "http://opencost.idp.local", creds: "—" },
  { name: "Pushgateway", url: "http://pushgateway.idp.local", creds: "—" },
  { name: "Local registry", url: "localhost:5003", creds: "no auth" },
  { name: "KAgent UI", url: "http://kagent.idp.local", creds: "—" },
  { name: "AI Assistant", url: "http://backstage.idp.local/ai-assistant", creds: "—" },
  { name: "AI Search", url: "http://backstage.idp.local/ai-search", creds: "VOYAGE_API_KEY" },
  { name: "IDP Assistant (A2A)", url: "http://idp-assistant.idp.local", creds: "—" },
  { name: "MLflow UI", url: "http://mlflow.idp.local", creds: "—" },
  { name: "MLflow page (portal)", url: "http://backstage.idp.local/mlflow", creds: "—" },
  { name: "AI Observability (Langfuse)", url: "http://backstage.idp.local/langfuse · http://langfuse.idp.local", creds: "installed by default; admin login printed at end of bootstrap" },
  { name: "Engineering Intelligence", url: "http://backstage.idp.local/engineering-intelligence", creds: "—" },
  { name: "Claude Metrics", url: "http://backstage.idp.local/claude-metrics", creds: "engineering managers, platform admins" },
  { name: "Agent approvals (HiTL)", url: "http://backstage.idp.local/approvals", creds: "bootstrap-ai.sh --adp" },
  { name: "Argo Rollouts", url: "http://argo-rollouts.idp.local", creds: "—" },
  { name: "Tempo (traces)", url: "http://tempo.idp.local", creds: "—" },
  { name: "Incidents (portal)", url: "http://backstage.idp.local/incidents", creds: "GitHub token" },
  { name: "AI Gateway (admin console)", url: "http://ai-gateway.idp.local", creds: "mcp :3000 · admin :15000 · metrics :15020" },
  { name: "LiteLLM (spend dashboard)", url: "http://litellm.idp.local · http://backstage.idp.local/litellm", creds: "installed by default; --skip-litellm opts out" },
  { name: "Approval service / event router", url: "http://approval-service.idp.local · http://agent-event-router.idp.local", creds: "bootstrap-ai.sh --adp" },
  { name: "MCP servers (8)", url: "http://<name>-mcp-server.idp.local/healthz", creds: "idp · qa · contract · github · cost · argocd · incident · security" },


];


type RepoMeta = {
  license: string | null;
  language: string | null;
  lastCommit: string | null;
};

type Diagram = {
  id: string;
  title: string;
  shortTitle: string;
  image: string;
  alt: string;
  caption: string;
  description: string;
  bullets: string[];
};

const diagrams: Diagram[] = [
  {
    id: "platform",
    title: "Platform Architecture",
    shortTitle: "Platform",
    image: platformArchitecture,
    alt: "Internal Developer Platform architecture: Backstage portal, Helm chart, service templates, AI/ML stack, observability, and AWS EKS",
    caption: "Portal, golden path, GitOps, AI/ML + agents, quality, observability and infrastructure layers",
    description: "High-level view of the 8-layer platform: developers interact through Backstage, the golden-path Helm chart and GitOps pipeline provision services, while AI/ML agents, QA gates, observability and security run underneath.",
    bullets: [
      "Backstage v1.56.2 portal with catalog, TechDocs and scaffolder",
      "Golden-path Helm chart + ArgoCD GitOps",
      "AI/ML stack, QA gates and observability built in",
    ],
  },
  {
    id: "aws",
    title: "AWS Single Region",
    shortTitle: "AWS Single",
    image: awsArchitecture,
    alt: "AWS deployment architecture: ALB, EKS, RDS, S3, ECR, Secrets Manager, IAM, CloudWatch, Crossplane and Terraform",
    caption: "EKS, networking, data and IaC on a single AWS region",
    description: "Production-grade single-region deployment on EKS with Terraform, Crossplane claims, managed data services and a defense-in-depth security layer.",
    bullets: [
      "VPC, EKS, ALB and IAM via Terraform / Crossplane",
      "RDS, S3, MSK, DynamoDB, Secrets Manager",
      "CloudWatch, GuardDuty, Security Hub and WAF",
    ],
  },
  {
    id: "planes",
    title: "Platform Planes",
    shortTitle: "Planes",
    image: PLATFORM_PLANES_IMAGE,
    alt: "Current platform planes diagram showing the developer, control, delivery, runtime, observability, security, data and AI layers",
    caption: "The current repository architecture across platform responsibilities",
    description: "The repository's current architecture view maps the developer experience to its control, delivery, runtime, observability, security, data and AI planes.",
    bullets: [
      "Backstage, AI Assistant and Learning Center at the developer edge",
      "GitOps, PR previews, policy gates and per-team alert routing",
      "Single-region EKS across three availability zones on AWS",
    ],
  },
  {
    id: "flows",
    title: "Interaction Flows",
    shortTitle: "Flows",
    image: interactionFlows,
    alt: "Developer and platform engineer interaction flows: CLI, Backstage portal, and AI Agent / MCP channels into the platform control plane",
    caption: "Developer, Platform Engineer and AI Agent via CLI, Backstage and the 8 MCP servers",
    description: "How developers, platform engineers and AI agents interact with the platform through the CLI, Backstage portal and MCP servers, gated by the ADP human-in-the-loop approval layer and traced end-to-end in Langfuse.",
    bullets: [
      "idp CLI and Backstage self-service entry points",
      "8 MCP servers: IDP, QA, Contract, GitHub, Cost, ArgoCD, Incident, Security",
      "ADP human-in-the-loop gate before any mutating action",
    ],
  },
];

function ArchitectureShowcase({ setLightboxSrc }: { setLightboxSrc: (src: string) => void }) {
  const [activeId, setActiveId] = useState<string>(diagrams[0].id);
  const active = diagrams.find((d) => d.id === activeId) ?? diagrams[0];

  return (
    <section className="py-16 md:py-24 px-4 sm:px-6 bg-section-alt">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-border pb-6 mb-8">
          <div className="space-y-2">
            <p className="text-sm font-semibold tracking-wider uppercase text-accent">Reference Architectures</p>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground">Visualizing the Platform</h2>
          </div>

          <nav className="flex flex-wrap gap-2" aria-label="Architecture diagram tabs">
            {diagrams.map((d) => (
              <button
                key={d.id}
                onClick={() => setActiveId(d.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors border ${
                  activeId === d.id
                    ? "bg-accent/10 text-accent border-accent/20"
                    : "text-muted-foreground hover:text-foreground hover:bg-card border-transparent"
                }`}
                aria-pressed={activeId === d.id}
              >
                {d.title}
              </button>
            ))}
          </nav>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3 group relative">
            <button
              onClick={() => setLightboxSrc(active.image)}
              className="block relative w-full text-left group"
              aria-label={`View ${active.title} diagram in full size`}
            >
              <img
                src={active.image}
                alt={active.alt}
                width={1536}
                height={1024}
                loading="lazy"
                className="relative rounded-xl border border-border shadow-2xl w-full h-auto group-hover:border-accent/40 transition-colors"
              />
              <div className="absolute inset-0 rounded-xl flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition-colors">
                <span className="opacity-0 group-hover:opacity-100 text-white text-sm font-medium px-4 py-2 rounded-lg bg-black/60 backdrop-blur-sm transition-opacity inline-flex items-center gap-2">
                  <Maximize2 size={16} /> Click to enlarge
                </span>
              </div>
            </button>
          </div>

          <div className="flex flex-col justify-center space-y-6 lg:pl-2">
            <div>
              <h3 className="text-lg font-semibold text-foreground">{active.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{active.description}</p>
            </div>

            <ul className="space-y-3">
              {active.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <span className="text-sm text-muted-foreground">{bullet}</span>
                </li>
              ))}
            </ul>

            <p className="text-xs text-muted-foreground leading-relaxed border-t border-border pt-4">
              {active.caption}
            </p>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {diagrams.map((d) => (
            <button
              key={d.id}
              onClick={() => setActiveId(d.id)}
              className={`relative p-1.5 rounded-lg border-2 transition-all text-left ${
                activeId === d.id
                  ? "border-accent bg-accent/5"
                  : "border-transparent hover:border-border"
              }`}
              aria-label={`${activeId === d.id ? "Active View" : d.shortTitle}: show ${d.title} diagram`}
            >
              <div className="aspect-video bg-card rounded-md overflow-hidden border border-border">
                <img
                  src={d.image}
                  alt={d.shortTitle}
                  loading="lazy"
                  className={`w-full h-full object-cover transition-all ${
                    activeId === d.id ? "opacity-100 grayscale-0" : "opacity-50 grayscale group-hover:grayscale-0 group-hover:opacity-80"
                  }`}
                />
              </div>
              <div className={`mt-2 text-[10px] font-bold text-center uppercase tracking-tighter ${activeId === d.id ? "text-accent" : "text-muted-foreground"}`}>
                {activeId === d.id ? "Active View" : d.shortTitle}
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function PlatformOSS() {
  const [meta, setMeta] = useState<RepoMeta>({ license: null, language: null, lastCommit: null });
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  const closeLightbox = useCallback(() => setLightboxSrc(null), []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const repoRes = await fetch("https://api.github.com/repos/moatazeldebsy/backstage-platform-template");
        if (!repoRes.ok) return;
        const repo = await repoRes.json();
        const commitsRes = await fetch("https://api.github.com/repos/moatazeldebsy/backstage-platform-template/commits?per_page=1");
        let lastCommit: string | null = null;
        if (commitsRes.ok) {
          const commits = await commitsRes.json();
          const date = commits?.[0]?.commit?.author?.date;
          if (date) {
            lastCommit = new Date(date).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
          }
        }
        if (!cancelled) {
          setMeta({
            license: repo?.license?.spdx_id || repo?.license?.name || null,
            language: repo?.language || null,
            lastCommit,
          });
        }
      } catch {
        // keep placeholders
      }
    })();
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    if (!lightboxSrc) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setLightboxSrc(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxSrc]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <Link
            to="/"
            className="flex w-fit mx-auto items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors mb-8"
          >
            <ArrowLeft size={16} /> Back to Home
          </Link>

          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-accent/10 text-accent mb-5">
            <Sparkles size={12} /> Open Source · Built in Public
          </span>

          <h1 className="text-3xl md:text-5xl font-bold text-foreground leading-tight mb-5">
            A production-ready Internal Developer Platform template
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            Backstage v1.56.2 developer portal, a golden-path Helm chart, 60 scaffold
            templates (services, infrastructure, QA, mobile and AI/ML), an AI/ML platform
            (KAgent + MLflow + 8 MCP servers) with an opt-in Agentic Development
            Platform, human-in-the-loop agent approvals and Langfuse LLM
            observability, an Engineering Intelligence dashboard (7-dimension health
            scoring + 5-level maturity model), a Bronze / Silver / Gold shift-left
            quality programme, full observability (Prometheus, Grafana, Loki, Tempo,
            Datadog) with a DORA entity tab, and AWS EKS 1.35 via Terraform across
            three availability zones — running locally on Kind in ~15 minutes.
          </p>


          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent text-accent-foreground font-medium hover:opacity-90 transition-opacity"
            >
              <Star size={16} /> Star on GitHub
            </a>
            <a
              href={REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border bg-card text-foreground font-medium hover:border-accent hover:text-accent transition-colors"
            >
              <Github size={16} /> View on GitHub
            </a>
            <a
              href={DOCS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border bg-card text-foreground font-medium hover:border-accent hover:text-accent transition-colors"
            >
              <BookOpen size={16} /> Read the docs
            </a>
            <a
              href={`${DOCS_URL}demo/`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border bg-card text-foreground font-medium hover:border-accent hover:text-accent transition-colors"
            >
              <Globe size={16} /> Try the live demo
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground border-t border-border pt-6">
            <span className="inline-flex items-center gap-2">
              <ShieldCheck size={14} className="text-accent" /> {meta.license ?? "Loading…"}
            </span>
            <span className="inline-flex items-center gap-2">
              <Wrench size={14} className="text-accent" /> {meta.language ?? "Loading…"}
            </span>
            <span className="inline-flex items-center gap-2">
              <Rocket size={14} className="text-accent" /> {meta.lastCommit ? `Last commit ${meta.lastCommit}` : "Loading…"}
            </span>
          </div>
        </div>
      </section>

      {/* Video Teaser */}
      <section className="py-10 md:py-14 px-4 sm:px-6 bg-section-alt">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-sm font-medium tracking-widest uppercase text-accent mb-3">See it in action</p>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">Under a minute inside the platform</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A quick tour of the Backstage portal, golden-path templates, AI agents and the developer experience.
            </p>
          </div>

          <div className="relative rounded-2xl overflow-hidden border border-border shadow-2xl bg-black">
            <div className="aspect-video">
              <video
                src={idpTeaser}
                poster={teaserPoster}
                controls
                preload="metadata"
                playsInline
                className="w-full h-full"
                aria-label="IDP platform teaser video"
              >
                <track kind="captions" src="" label="English" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>

          <p className="mt-4 text-center text-xs text-muted-foreground">
            Prefer reading?{" "}
            <a href={DOCS_URL} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
              The docs site walks the same path step by step
            </a>
            .
          </p>
        </div>
      </section>

      {/* Architecture Diagrams — Tabbed Showcase */}
      <ArchitectureShowcase setLightboxSrc={setLightboxSrc} />

      {/* Product screenshots */}
      <ScreenshotGallery setLightboxSrc={setLightboxSrc} />



      {/* Problem */}
      <section className="py-16 md:py-20 px-4 sm:px-6 bg-section-alt">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm font-medium tracking-widest uppercase text-accent mb-3">The Problem</p>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-10 max-w-2xl">
            Shipping a new service shouldn't take weeks.
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {problems.map((p) => {
              const Icon = p.icon;
              return (
                <div key={p.title} className="rounded-2xl border border-border bg-card p-6">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                    <Icon size={20} className="text-accent" />
                  </div>
                  <h3 className="text-base font-semibold text-foreground mb-2">{p.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-16 md:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm font-medium tracking-widest uppercase text-accent mb-3">What it gives you</p>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-10">A complete platform, batteries included</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {capabilities.map((c) => {
              const Icon = c.icon;
              return (
                <div
                  key={c.title}
                  className="rounded-2xl border border-border bg-card p-6 hover:border-accent/40 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                    <Icon size={22} className="text-accent" />
                  </div>
                  <h3 className="text-base font-semibold text-foreground mb-2">{c.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{c.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Golden Path */}
      <section className="py-16 md:py-20 px-4 sm:px-6 bg-section-alt">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm font-medium tracking-widest uppercase text-accent mb-3">The Golden Path</p>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-10">Template → Code → Live</h2>
          <div className="grid md:grid-cols-3 gap-5 relative">
            {goldenPath.map((s, i) => (
              <div key={s.step} className="relative rounded-2xl border border-border bg-card p-6">
                <div className="absolute -top-3 -left-3 w-10 h-10 rounded-xl bg-accent text-accent-foreground flex items-center justify-center font-bold shadow-md">
                  {s.step}
                </div>
                <h3 className="text-base font-semibold text-foreground mt-3 mb-2">{s.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                {i < goldenPath.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 text-accent text-2xl select-none">→</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quick Start */}
      <section className="py-16 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <p className="text-sm font-medium tracking-widest uppercase text-accent mb-3">Quick Start</p>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">Spin it up in minutes</h2>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            A local sandbox runs on Kind so you can explore the portal, templates and pipelines without an AWS bill.
          </p>
          <CodeBlock code={quickStart} language="bash" />

          <h3 className="text-lg font-semibold text-foreground mt-10 mb-3 flex items-center gap-2">
            <Sparkles size={18} className="text-accent" /> Optional — AI / ML stack + Agentic Platform (ADP)
          </h3>
          <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
            Adds KAgent, MLflow and the MCP servers on top of the local cluster, and optionally the
            Agentic Development Platform with its human-in-the-loop approval gate. Requires
            an Anthropic API key in <code className="px-1 py-0.5 rounded bg-secondary/60">local/.env</code>.
          </p>

          <CodeBlock code={aiBootstrap} language="bash" />

          <h3 className="text-lg font-semibold text-foreground mt-10 mb-3 flex items-center gap-2">
            <Cloud size={18} className="text-accent" /> Bootstrap on AWS (EKS)
          </h3>
          <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
            Provisions VPC, EKS, ECR, IAM (OIDC + IRSA), RDS, S3 and Secrets Manager via Terraform,
            then deploys all platform components.
          </p>
          <CodeBlock code={awsBootstrap} language="bash" />

        </div>
      </section>

      {/* Local services */}
      <section className="py-16 md:py-20 px-4 sm:px-6 bg-section-alt">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-start gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
              <Globe size={20} className="text-accent" />
            </div>
            <div>
              <p className="text-sm font-medium tracking-widest uppercase text-accent mb-1">Local services</p>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">Everything reachable on <code className="text-accent">*.idp.local</code></h2>
              <p className="text-sm text-muted-foreground mt-2 max-w-2xl">
                <code>/etc/hosts</code> entries are written automatically by <code>bootstrap-local.sh</code> (sudo on first run).
              </p>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card overflow-hidden">
            <div className="grid grid-cols-[1.2fr_1.5fr_1fr] text-xs font-semibold uppercase tracking-wider text-muted-foreground bg-secondary/40 px-5 py-3">
              <span>Service</span>
              <span>URL</span>
              <span className="flex items-center gap-1.5"><KeyRound size={12} /> Credentials</span>
            </div>
            {localServices.map((s, i) => (
              <div
                key={s.name}
                className={`grid grid-cols-[1.2fr_1.5fr_1fr] items-center px-5 py-3 text-sm ${
                  i !== localServices.length - 1 ? "border-b border-border" : ""
                }`}
              >
                <span className="font-medium text-foreground">{s.name}</span>
                <span className="text-muted-foreground font-mono text-xs truncate">{s.url}</span>
                <span className="text-muted-foreground text-xs">{s.creds}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* idp CLI */}
      <section className="py-16 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-start gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
              <Terminal size={20} className="text-accent" />
            </div>
            <div>
              <p className="text-sm font-medium tracking-widest uppercase text-accent mb-1">The <code>idp</code> CLI</p>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">Day-2 golden path for scaffolding</h2>
            </div>
          </div>
          <p className="text-muted-foreground mb-6 leading-relaxed">
            Uses the Backstage Scaffolder API when reachable — full golden path with GitHub repo,
            catalog registration, TechDocs and a GitOps PR. Falls back to local file generation with{" "}
            <code className="px-1 py-0.5 rounded bg-secondary/60">--local</code>.
          </p>
          <CodeBlock code={idpCli} language="bash" />
        </div>
      </section>

      {/* Architecture */}
      <section className="py-16 md:py-20 px-4 sm:px-6 bg-section-alt">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-start gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
              <Layers size={20} className="text-accent" />
            </div>
            <div>
              <p className="text-sm font-medium tracking-widest uppercase text-accent mb-1">Architecture</p>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">Reference tech stack</h2>
            </div>
          </div>
          <div className="space-y-5">
            {techStack.map((cat) => (
              <div key={cat.category} className="rounded-2xl border border-border bg-card p-5 md:p-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                  {cat.category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {cat.tools.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center px-3 py-1.5 rounded-md bg-secondary/60 text-secondary-foreground text-xs font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-border bg-card p-5 md:p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4">
              Tested compatibility matrix
            </p>
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-2">
              {compatibility.map((c) => (
                <div key={c.component} className="flex items-baseline justify-between gap-3 border-b border-border/60 py-1.5 last:border-b-0">
                  <span className="text-sm text-foreground">{c.component}</span>
                  <span className="text-xs text-muted-foreground font-mono">{c.version}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Roadmap */}
      <section className="py-16 md:py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm font-medium tracking-widest uppercase text-accent mb-3">Roadmap</p>
          <div className="flex items-end justify-between flex-wrap gap-4 mb-10">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">Where it's heading</h2>
              <p className="text-xs text-muted-foreground mt-2">
                Snapshot of{" "}
                <a href="https://github.com/users/moatazeldebsy/projects/5" target="_blank" rel="noopener noreferrer" className="text-accent underline">
                  GitHub Project
                </a>{" "}
                · Dec 25, 2026
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <CheckCircle2 size={18} className="text-accent" />
                <h3 className="font-semibold text-foreground">Shipped</h3>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {roadmap.shipped.map((i) => <li key={i}>• {i}</li>)}
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <Loader2 size={18} className="text-accent" />
                <h3 className="font-semibold text-foreground">In progress</h3>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {roadmap.inProgress.map((i) => <li key={i}>• {i}</li>)}
              </ul>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles size={18} className="text-accent" />
                <h3 className="font-semibold text-foreground">Planned</h3>
              </div>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {roadmap.planned.map((i) => <li key={i}>• {i}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contribute */}
      <section className="py-16 md:py-20 px-4 sm:px-6 bg-section-alt">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm font-medium tracking-widest uppercase text-accent mb-3">Contribute</p>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">Help shape the platform</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Early users, contributors and feedback are exactly what this needs right now.
          </p>
          <div className="grid sm:grid-cols-3 gap-4 text-left">
            <a href={REPO_URL} target="_blank" rel="noopener noreferrer"
              className="rounded-2xl border border-border bg-card p-6 hover:border-accent hover:shadow-lg transition-all group">
              <Star size={22} className="text-accent mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Star the repo</h3>
              <p className="text-sm text-muted-foreground">Follow progress and signal interest.</p>
              <span className="text-xs text-accent mt-3 inline-block group-hover:translate-x-1 transition-transform">GitHub →</span>
            </a>
            <a href={ISSUES_URL} target="_blank" rel="noopener noreferrer"
              className="rounded-2xl border border-border bg-card p-6 hover:border-accent hover:shadow-lg transition-all group">
              <Bug size={22} className="text-accent mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Open an issue</h3>
              <p className="text-sm text-muted-foreground">Report bugs or request features.</p>
              <span className="text-xs text-accent mt-3 inline-block group-hover:translate-x-1 transition-transform">Issues →</span>
            </a>
            <a href={DISCUSSIONS_URL} target="_blank" rel="noopener noreferrer"
              className="rounded-2xl border border-border bg-card p-6 hover:border-accent hover:shadow-lg transition-all group">
              <MessageSquare size={22} className="text-accent mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Join discussions</h3>
              <p className="text-sm text-muted-foreground">Share use cases and ideas.</p>
              <span className="text-xs text-accent mt-3 inline-block group-hover:translate-x-1 transition-transform">Discussions →</span>
            </a>
          </div>
        </div>
      </section>

      <Footer />

      {/* Lightbox */}
      {lightboxSrc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4 md:p-8"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
        >
          <button
            onClick={(e) => { e.stopPropagation(); closeLightbox(); }}
            className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
            aria-label="Close"
          >
            <X size={24} />
          </button>
          <img
            src={lightboxSrc}
            alt="Full-size architecture diagram"
            className="max-w-full max-h-full rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </div>
  );
}
