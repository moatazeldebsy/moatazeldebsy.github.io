export interface HubTool {
  name: string;
  category: string;
  description: string;
  url: string;
  logo?: string;
  emoji?: string;
}

export const tools: HubTool[] = [
  // Developer Portals
  { name: "Backstage", category: "Developer Portals", description: "Open-source IDP framework by Spotify.", url: "https://backstage.io", logo: "/logos/backstage.svg" },
  { name: "Port", category: "Developer Portals", description: "No-code internal developer portal.", url: "https://www.port.io", emoji: "🚢" },
  { name: "Cortex", category: "Developer Portals", description: "Service catalog and scorecards.", url: "https://www.cortex.io", emoji: "📇" },
  { name: "OpsLevel", category: "Developer Portals", description: "Service ownership and maturity.", url: "https://www.opslevel.com", emoji: "📈" },

  // GitOps & CD
  { name: "ArgoCD", category: "GitOps & CD", description: "Declarative GitOps continuous delivery for Kubernetes.", url: "https://argo-cd.readthedocs.io", logo: "/logos/argocd.svg" },
  { name: "Flux", category: "GitOps & CD", description: "GitOps toolkit, CNCF graduated.", url: "https://fluxcd.io", logo: "/logos/flux.svg" },
  { name: "GitHub Actions", category: "GitOps & CD", description: "Native CI/CD on GitHub.", url: "https://github.com/features/actions", logo: "/logos/github.svg" },
  { name: "CircleCI", category: "GitOps & CD", description: "Cloud-native CI/CD platform.", url: "https://circleci.com", logo: "/logos/circleci.svg" },

  // IaC & Provisioning
  { name: "Terraform", category: "IaC & Provisioning", description: "Infrastructure as code by HashiCorp.", url: "https://developer.hashicorp.com/terraform", logo: "/logos/terraform.svg" },
  { name: "Crossplane", category: "IaC & Provisioning", description: "Manage cloud infra with Kubernetes APIs.", url: "https://www.crossplane.io", logo: "/logos/crossplane.svg" },
  { name: "Pulumi", category: "IaC & Provisioning", description: "IaC in real programming languages.", url: "https://www.pulumi.com", logo: "/logos/pulumi.svg" },

  // Kubernetes & Runtime
  { name: "Kubernetes", category: "Kubernetes & Runtime", description: "Container orchestration standard.", url: "https://kubernetes.io", logo: "/logos/kubernetes.svg" },
  { name: "Helm", category: "Kubernetes & Runtime", description: "Package manager for Kubernetes.", url: "https://helm.sh", logo: "/logos/helm.svg" },
  { name: "Istio", category: "Kubernetes & Runtime", description: "Service mesh for microservices.", url: "https://istio.io", logo: "/logos/istio.svg" },
  { name: "Cilium", category: "Kubernetes & Runtime", description: "eBPF-powered networking and security.", url: "https://cilium.io", logo: "/logos/cilium.svg" },

  // Observability
  { name: "Prometheus", category: "Observability", description: "Metrics and alerting toolkit.", url: "https://prometheus.io", logo: "/logos/prometheus.svg" },
  { name: "Grafana", category: "Observability", description: "Dashboards and visualization.", url: "https://grafana.com", logo: "/logos/grafana.svg" },
  { name: "OpenTelemetry", category: "Observability", description: "Vendor-neutral telemetry standard.", url: "https://opentelemetry.io", logo: "/logos/opentelemetry.svg" },
  { name: "Datadog", category: "Observability", description: "Unified observability platform.", url: "https://www.datadoghq.com", logo: "/logos/datadog.svg" },

  // Security & Policy
  { name: "OPA / Gatekeeper", category: "Security & Policy", description: "Policy-as-code engine for Kubernetes.", url: "https://www.openpolicyagent.org", emoji: "🛡️" },
  { name: "Kyverno", category: "Security & Policy", description: "Kubernetes-native policy management.", url: "https://kyverno.io", logo: "/logos/kyverno.svg" },
  { name: "Trivy", category: "Security & Policy", description: "Vulnerability scanner for code, images, IaC.", url: "https://trivy.dev", logo: "/logos/trivy.svg" },
  { name: "Vault", category: "Security & Policy", description: "Secrets management by HashiCorp.", url: "https://developer.hashicorp.com/vault", logo: "/logos/vault.svg" },

  // DevEx
  { name: "Coder", category: "DevEx", description: "Self-hosted cloud development environments.", url: "https://coder.com", logo: "/logos/coder.svg" },
  { name: "Dev Containers", category: "DevEx", description: "Open standard for dev environments as code.", url: "https://containers.dev", emoji: "📦" },
  { name: "DX", category: "DevEx", description: "Measure DevEx with DORA + DevEx index.", url: "https://getdx.com", emoji: "📊" },
  { name: "GitHub Copilot", category: "DevEx", description: "AI pair programmer.", url: "https://github.com/features/copilot", logo: "/logos/github.svg" },

  // AI for PE
  { name: "K8sGPT", category: "AI for Platform Engineering", description: "AI-driven Kubernetes diagnostics.", url: "https://k8sgpt.ai", emoji: "🤖" },
  { name: "LiteLLM", category: "AI for Platform Engineering", description: "Unified gateway for 100+ LLM providers.", url: "https://www.litellm.ai", emoji: "🌐" },
  { name: "Langfuse", category: "AI for Platform Engineering", description: "Open-source LLM observability.", url: "https://langfuse.com", emoji: "🔭" },
];

export const toolCategories = ["All", ...Array.from(new Set(tools.map((t) => t.category)))];
