export interface CheatSheetSection {
  heading: string;
  code: string;
  language?: string;
}

export interface CheatSheet {
  slug: string;
  title: string;
  category: string;
  description: string;
  icon?: string;
  sections: CheatSheetSection[];
}

export const cheatsheets: CheatSheet[] = [
  {
    slug: "kubectl",
    title: "kubectl Essentials",
    category: "Kubernetes",
    description: "The most-used kubectl commands for daily platform work.",
    icon: "☸️",
    sections: [
      {
        heading: "Context & Cluster",
        language: "bash",
        code: `kubectl config get-contexts
kubectl config use-context <name>
kubectl cluster-info
kubectl get nodes -o wide`,
      },
      {
        heading: "Inspect Workloads",
        language: "bash",
        code: `kubectl get pods -A
kubectl get deploy,svc,ing -n <ns>
kubectl describe pod <name> -n <ns>
kubectl logs -f <pod> -c <container>`,
      },
      {
        heading: "Debugging",
        language: "bash",
        code: `kubectl exec -it <pod> -- sh
kubectl port-forward svc/<svc> 8080:80
kubectl debug <pod> -it --image=busybox
kubectl get events --sort-by=.lastTimestamp`,
      },
      {
        heading: "Apply & Rollout",
        language: "bash",
        code: `kubectl apply -f manifest.yaml
kubectl rollout status deploy/<name>
kubectl rollout undo deploy/<name>
kubectl scale deploy/<name> --replicas=3`,
      },
    ],
  },
  {
    slug: "helm",
    title: "Helm Commands",
    category: "Kubernetes",
    description: "Package, install, and upgrade Helm charts.",
    icon: "⎈",
    sections: [
      {
        heading: "Repos",
        language: "bash",
        code: `helm repo add prometheus-community https://prometheus-community.github.io/helm-charts
helm repo update
helm search repo prometheus`,
      },
      {
        heading: "Lifecycle",
        language: "bash",
        code: `helm install my-app ./chart -n app --create-namespace
helm upgrade --install my-app ./chart -f values.prod.yaml
helm rollback my-app 1
helm uninstall my-app -n app`,
      },
      {
        heading: "Inspect",
        language: "bash",
        code: `helm list -A
helm get values my-app -n app
helm template my-app ./chart -f values.yaml | less`,
      },
    ],
  },
  {
    slug: "terraform",
    title: "Terraform Workflow",
    category: "IaC",
    description: "Plan, apply, and manage Terraform state safely.",
    icon: "🟣",
    sections: [
      {
        heading: "Core Workflow",
        language: "bash",
        code: `terraform init
terraform fmt -recursive
terraform validate
terraform plan -out=tf.plan
terraform apply tf.plan`,
      },
      {
        heading: "State",
        language: "bash",
        code: `terraform state list
terraform state show <addr>
terraform state mv <src> <dst>
terraform import <addr> <id>`,
      },
      {
        heading: "Workspaces",
        language: "bash",
        code: `terraform workspace list
terraform workspace new staging
terraform workspace select prod`,
      },
    ],
  },
  {
    slug: "argocd",
    title: "ArgoCD CLI",
    category: "GitOps",
    description: "Manage GitOps applications from the terminal.",
    icon: "🐙",
    sections: [
      {
        heading: "Auth",
        language: "bash",
        code: `argocd login <argocd-server>
argocd account update-password`,
      },
      {
        heading: "Apps",
        language: "bash",
        code: `argocd app list
argocd app get <name>
argocd app sync <name>
argocd app rollback <name> <id>
argocd app diff <name>`,
      },
      {
        heading: "Create",
        language: "bash",
        code: `argocd app create my-app \\
  --repo https://github.com/org/repo.git \\
  --path k8s/overlays/prod \\
  --dest-server https://kubernetes.default.svc \\
  --dest-namespace prod`,
      },
    ],
  },
  {
    slug: "backstage-catalog",
    title: "Backstage Catalog YAML",
    category: "Developer Portals",
    description: "Reference catalog-info.yaml entities.",
    icon: "🎭",
    sections: [
      {
        heading: "Component",
        language: "yaml",
        code: `apiVersion: backstage.io/v1alpha1
kind: Component
metadata:
  name: checkout-service
  description: Handles checkout flow
  annotations:
    github.com/project-slug: org/checkout-service
  tags: [java, payments]
spec:
  type: service
  lifecycle: production
  owner: team-payments
  system: commerce
  providesApis: [checkout-api]`,
      },
      {
        heading: "API",
        language: "yaml",
        code: `apiVersion: backstage.io/v1alpha1
kind: API
metadata:
  name: checkout-api
spec:
  type: openapi
  lifecycle: production
  owner: team-payments
  definition:
    $text: ./openapi.yaml`,
      },
    ],
  },
  {
    slug: "docker",
    title: "Docker & Containers",
    category: "Containers",
    description: "Build, run, and debug containers.",
    icon: "🐳",
    sections: [
      {
        heading: "Images",
        language: "bash",
        code: `docker build -t app:dev .
docker images
docker push registry.example.com/app:dev
docker scout cves app:dev`,
      },
      {
        heading: "Containers",
        language: "bash",
        code: `docker run --rm -it -p 8080:80 app:dev
docker ps -a
docker logs -f <id>
docker exec -it <id> sh`,
      },
      {
        heading: "Compose",
        language: "bash",
        code: `docker compose up -d
docker compose logs -f api
docker compose down -v`,
      },
    ],
  },
  {
    slug: "git-platform",
    title: "Git for Platform Teams",
    category: "Source Control",
    description: "Worktrees, hooks, signed commits, and rescue moves.",
    icon: "🌿",
    sections: [
      {
        heading: "Worktrees",
        language: "bash",
        code: `git worktree add ../feature-x feature-x
git worktree list
git worktree remove ../feature-x`,
      },
      {
        heading: "Signed Commits",
        language: "bash",
        code: `git config --global commit.gpgsign true
git config --global user.signingkey <KEYID>
git commit -S -m "feat: signed"`,
      },
      {
        heading: "Rescue",
        language: "bash",
        code: `git reflog
git restore --staged <file>
git reset --hard HEAD@{1}
git cherry-pick <sha>`,
      },
    ],
  },
  {
    slug: "promql",
    title: "Prometheus PromQL",
    category: "Observability",
    description: "Query patterns for metrics and SLOs.",
    icon: "🔥",
    sections: [
      {
        heading: "Rates & Aggregation",
        language: "promql",
        code: `rate(http_requests_total[5m])
sum by (status) (rate(http_requests_total[5m]))
histogram_quantile(0.95, sum by (le) (rate(http_request_duration_seconds_bucket[5m])))`,
      },
      {
        heading: "Error Budgets",
        language: "promql",
        code: `sum(rate(http_requests_total{status=~"5.."}[5m]))
  /
sum(rate(http_requests_total[5m]))`,
      },
      {
        heading: "Saturation",
        language: "promql",
        code: `1 - avg by (instance) (rate(node_cpu_seconds_total{mode="idle"}[5m]))
node_memory_MemAvailable_bytes / node_memory_MemTotal_bytes`,
      },
    ],
  },
  {
    slug: "opa-rego",
    title: "OPA / Rego Basics",
    category: "Security & Policy",
    description: "Policy-as-code building blocks for Gatekeeper and Conftest.",
    icon: "🛡️",
    sections: [
      {
        heading: "Require non-root containers",
        language: "rego",
        code: `# Rego v1 (OPA 1.0+). Gatekeeper needs version: "v1" in the template.
package k8s.security

deny contains msg if {
  input.kind == "Pod"
  some c in input.spec.containers
  not c.securityContext.runAsNonRoot
  msg := sprintf("container %v must run as non-root", [c.name])
}`,
      },
      {
        heading: "Require labels",
        language: "rego",
        code: `package k8s.required_labels

required := {"owner", "team", "env"}

deny contains msg if {
  missing := required - {k | input.metadata.labels[k]}
  count(missing) > 0
  msg := sprintf("missing labels: %v", [missing])
}`,
      },
    ],
  },
  {
    slug: "incident-response",
    title: "Incident Response Checklist",
    category: "SRE",
    description: "Run a calm, structured incident from page to postmortem.",
    icon: "🚨",
    sections: [
      {
        heading: "First 5 Minutes",
        code: `1. Acknowledge the page.
2. Open the incident channel.
3. Assign roles: Incident Commander, Comms, Scribe.
4. Confirm impact: who is affected, how badly.
5. Post initial status update.`,
      },
      {
        heading: "Stabilize",
        code: `- Try a known-safe rollback before deep debugging.
- Disable the suspect feature flag.
- Scale up if saturation is the symptom.
- Throttle / shed load if the upstream is overloaded.`,
      },
      {
        heading: "Resolve & Learn",
        code: `- Confirm metrics returned to baseline for 15+ minutes.
- Send all-clear comms.
- Schedule blameless postmortem within 5 working days.
- File action items with owners and due dates.`,
      },
    ],
  },
];

export const cheatsheetCategories = Array.from(
  new Set(cheatsheets.map((c) => c.category))
);
