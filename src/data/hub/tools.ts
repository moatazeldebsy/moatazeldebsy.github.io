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
  { name: "Backstage", category: "Developer Portals", description: "Open-source IDP framework by Spotify.", url: "https://backstage.io", logo: "https://raw.githubusercontent.com/cncf/artwork/main/projects/backstage/icon/color/backstage-icon-color.svg" },
  { name: "Port", category: "Developer Portals", description: "No-code internal developer portal.", url: "https://www.port.io", emoji: "🚢" },
  { name: "Cortex", category: "Developer Portals", description: "Service catalog and scorecards.", url: "https://www.cortex.io", emoji: "📇" },
  { name: "OpsLevel", category: "Developer Portals", description: "Service ownership and maturity.", url: "https://www.opslevel.com", emoji: "📈" },

  // GitOps & CD
  { name: "ArgoCD", category: "GitOps & CD", description: "Declarative GitOps continuous delivery for Kubernetes.", url: "https://argo-cd.readthedocs.io", logo: "https://raw.githubusercontent.com/cncf/artwork/main/projects/argo/icon/color/argo-icon-color.svg" },
  { name: "Flux", category: "GitOps & CD", description: "GitOps toolkit, CNCF graduated.", url: "https://fluxcd.io", logo: "https://raw.githubusercontent.com/cncf/artwork/main/projects/flux/icon/color/flux-icon-color.svg" },
  { name: "GitHub Actions", category: "GitOps & CD", description: "Native CI/CD on GitHub.", url: "https://github.com/features/actions", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  { name: "CircleCI", category: "GitOps & CD", description: "Cloud-native CI/CD platform.", url: "https://circleci.com", logo: "https://cdn.simpleicons.org/circleci" },

  // IaC & Provisioning
  { name: "Terraform", category: "IaC & Provisioning", description: "Infrastructure as code by HashiCorp.", url: "https://developer.hashicorp.com/terraform", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg" },
  { name: "Crossplane", category: "IaC & Provisioning", description: "Manage cloud infra with Kubernetes APIs.", url: "https://www.crossplane.io", logo: "https://raw.githubusercontent.com/cncf/artwork/main/projects/crossplane/icon/color/crossplane-icon-color.svg" },
  { name: "Pulumi", category: "IaC & Provisioning", description: "IaC in real programming languages.", url: "https://www.pulumi.com", logo: "https://cdn.simpleicons.org/pulumi" },

  // Kubernetes & Runtime
  { name: "Kubernetes", category: "Kubernetes & Runtime", description: "Container orchestration standard.", url: "https://kubernetes.io", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg" },
  { name: "Helm", category: "Kubernetes & Runtime", description: "Package manager for Kubernetes.", url: "https://helm.sh", logo: "https://cdn.simpleicons.org/helm" },
  { name: "Istio", category: "Kubernetes & Runtime", description: "Service mesh for microservices.", url: "https://istio.io", logo: "https://raw.githubusercontent.com/cncf/artwork/main/projects/istio/icon/color/istio-icon-color.svg" },
  { name: "Cilium", category: "Kubernetes & Runtime", description: "eBPF-powered networking and security.", url: "https://cilium.io", logo: "https://raw.githubusercontent.com/cncf/artwork/main/projects/cilium/icon/color/cilium_icon-color.svg" },

  // Observability
  { name: "Prometheus", category: "Observability", description: "Metrics and alerting toolkit.", url: "https://prometheus.io", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prometheus/prometheus-original.svg" },
  { name: "Grafana", category: "Observability", description: "Dashboards and visualization.", url: "https://grafana.com", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/grafana/grafana-original.svg" },
  { name: "OpenTelemetry", category: "Observability", description: "Vendor-neutral telemetry standard.", url: "https://opentelemetry.io", logo: "https://raw.githubusercontent.com/cncf/artwork/main/projects/opentelemetry/icon/color/opentelemetry-icon-color.svg" },
  { name: "Datadog", category: "Observability", description: "Unified observability platform.", url: "https://www.datadoghq.com", logo: "https://cdn.simpleicons.org/datadog" },

  // Security & Policy
  { name: "OPA / Gatekeeper", category: "Security & Policy", description: "Policy-as-code engine for Kubernetes.", url: "https://www.openpolicyagent.org", emoji: "🛡️" },
  { name: "Kyverno", category: "Security & Policy", description: "Kubernetes-native policy management.", url: "https://kyverno.io", logo: "https://raw.githubusercontent.com/cncf/artwork/main/projects/kyverno/icon/color/kyverno-icon-color.svg" },
  { name: "Trivy", category: "Security & Policy", description: "Vulnerability scanner for code, images, IaC.", url: "https://trivy.dev", logo: "https://cdn.simpleicons.org/trivy" },
  { name: "Vault", category: "Security & Policy", description: "Secrets management by HashiCorp.", url: "https://developer.hashicorp.com/vault", logo: "https://cdn.simpleicons.org/vault" },

  // DevEx
  { name: "Coder", category: "DevEx", description: "Self-hosted cloud development environments.", url: "https://coder.com", logo: "https://cdn.simpleicons.org/coder" },
  { name: "Dev Containers", category: "DevEx", description: "Open standard for dev environments as code.", url: "https://containers.dev", emoji: "📦" },
  { name: "DX", category: "DevEx", description: "Measure DevEx with DORA + DevEx index.", url: "https://getdx.com", emoji: "📊" },
  { name: "GitHub Copilot", category: "DevEx", description: "AI pair programmer.", url: "https://github.com/features/copilot", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },

  // AI for PE
  { name: "K8sGPT", category: "AI for Platform Engineering", description: "AI-driven Kubernetes diagnostics.", url: "https://k8sgpt.ai", emoji: "🤖" },
  { name: "LiteLLM", category: "AI for Platform Engineering", description: "Unified gateway for 100+ LLM providers.", url: "https://www.litellm.ai", emoji: "🌐" },
  { name: "Langfuse", category: "AI for Platform Engineering", description: "Open-source LLM observability.", url: "https://langfuse.com", emoji: "🔭" },
];

export const toolCategories = ["All", ...Array.from(new Set(tools.map((t) => t.category)))];
