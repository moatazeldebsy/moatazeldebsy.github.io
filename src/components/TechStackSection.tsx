import awsLogo from "@/assets/aws-logo.svg";
import mobilewrightLogo from "@/assets/mobilewright-logo.webp";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

// Logos too dark to see on the dark theme; shown in white there.
const DARK_LOGOS = ["Helm", "AWS", "GitHub Actions", "CircleCI", "Trivy", "GitHub Copilot", "Claude Code", "Confluence", "Kafka"];

const categories = [
  {
    label: "Platform & Infrastructure",
    tools: [
      { name: "Kubernetes", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg" },
      { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
      { name: "Terraform", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/terraform/terraform-original.svg" },
      
      { name: "Helm", logo: "https://cdn.simpleicons.org/helm" },
      { name: "Backstage", logo: "https://raw.githubusercontent.com/cncf/artwork/main/projects/backstage/icon/color/backstage-icon-color.svg" },
      { name: "AWS", logo: awsLogo },
      { name: "Crossplane", logo: "https://raw.githubusercontent.com/cncf/artwork/main/projects/crossplane/icon/color/crossplane-icon-color.svg" },
      { name: "Istio", logo: "https://raw.githubusercontent.com/cncf/artwork/main/projects/istio/icon/color/istio-icon-color.svg" },
      { name: "Cilium", logo: "https://raw.githubusercontent.com/cncf/artwork/main/projects/cilium/icon/color/cilium_icon-color.svg" },
    ],
  },
  {
    label: "CI/CD & GitOps",
    tools: [
      { name: "GitHub Actions", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
      { name: "CircleCI", logo: "https://cdn.simpleicons.org/circleci" },
      { name: "ArgoCD", logo: "https://raw.githubusercontent.com/cncf/artwork/main/projects/argo/icon/color/argo-icon-color.svg" },
    ],
  },
  {
    label: "Testing & Quality",
    tools: [
      { name: "Playwright", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/playwright/playwright-original.svg" },
      { name: "Selenium", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/selenium/selenium-original.svg" },
      { name: "Appium", logo: "https://cdn.simpleicons.org/appium" },
      { name: "Mobilewright", logo: mobilewrightLogo },
      { name: "Espresso", emoji: "☕" },
      { name: "XCUITest", emoji: "🍎" },
    ],
  },
  {
    label: "Observability & SRE",
    tools: [
      { name: "Grafana", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/grafana/grafana-original.svg" },
      { name: "Prometheus", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prometheus/prometheus-original.svg" },
      { name: "Datadog", logo: "https://cdn.simpleicons.org/datadog" },
      { name: "PagerDuty", logo: "https://cdn.simpleicons.org/pagerduty" },
    ],
  },
  {
    label: "Security & Policy",
    tools: [
      { name: "SonarCloud", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sonarqube/sonarqube-original.svg" },
      { name: "Kyverno", logo: "https://raw.githubusercontent.com/cncf/artwork/main/projects/kyverno/icon/color/kyverno-icon-color.svg" },
      { name: "OPA / Gatekeeper", emoji: "🛡️" },
      { name: "Trivy", logo: "https://cdn.simpleicons.org/trivy" },
      { name: "Checkov", emoji: "✅" },
      { name: "Vault", logo: "https://cdn.simpleicons.org/vault" },
    ],
  },
  {
    label: "AI-Assisted Development",
    tools: [
      { name: "GitHub Copilot", logo: "https://cdn.simpleicons.org/githubcopilot" },
      { name: "Claude Code", logo: "https://cdn.simpleicons.org/anthropic" },
      { name: "Agentic AI", emoji: "🤖" },
    ],
  },
  {
    label: "AI & ML",
    tools: [
      { name: "Langfuse", emoji: "🔭" },
      { name: "LiteLLM", emoji: "🌐" },
      { name: "Agent Gateway", emoji: "🛜" },
      { name: "KAgent / MCP servers", emoji: "🤖" },
    ],
  },
  {
    label: "FinOps",
    tools: [
      { name: "Kubecost", emoji: "💰" },
      { name: "OpenCost", logo: "https://raw.githubusercontent.com/cncf/artwork/main/projects/opencost/icon/color/Opencost_Icon_Color.svg" },
    ],
  },
  {
    label: "Languages & Collaboration",
    tools: [
      { name: "TypeScript", logo: "https://cdn.simpleicons.org/typescript" },
      { name: "Java", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
      { name: "Go", logo: "https://cdn.simpleicons.org/go" },
      { name: "Jira", logo: "https://cdn.simpleicons.org/jira" },
      { name: "Confluence", logo: "https://cdn.simpleicons.org/confluence" },
    ],
  },
  {
    label: "Databases & Messaging",
    tools: [
      { name: "PostgreSQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
      { name: "Redis", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg" },
      { name: "Kafka", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apachekafka/apachekafka-original.svg" },
    ],
  },
  {
    label: "DevEx & Developer Productivity",
    tools: [
      { name: "DX", emoji: "📊" },
      { name: "Gitpod", logo: "https://cdn.simpleicons.org/gitpod" },
      { name: "DevPod", emoji: "📦" },
    ],
  },
  {
    label: "Documentation",
    tools: [
      { name: "TechDocs", logo: "https://raw.githubusercontent.com/cncf/artwork/main/projects/backstage/icon/color/backstage-icon-color.svg" },
      { name: "MkDocs", emoji: "📚" },
    ],
  },
];

export default function TechStackSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="techstack" className="py-24 md:py-32 section-padding bg-secondary/30">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <p
          className={`text-sm font-medium tracking-widest uppercase text-accent mb-3 ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
        >
          Tech Stack
        </p>
        <h2
          className={`text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
          style={{ animationDelay: "0.1s" }}
        >
          Tools & technologies I work with
        </h2>
        <p
          className={`text-muted-foreground max-w-2xl mb-14 leading-relaxed ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
          style={{ animationDelay: "0.15s" }}
        >
          A curated selection of the platforms, frameworks, and tools I use to build reliable, scalable, and developer-friendly systems.
        </p>

        <div className="space-y-10">
          {categories.map((cat, ci) => (
            <div
              key={cat.label}
              className={`${isVisible ? "animate-fade-up" : "opacity-0"}`}
              style={{ animationDelay: `${0.2 + ci * 0.08}s` }}
            >
              <h3 className="text-xs font-semibold tracking-widest uppercase text-muted-foreground mb-4">
                {cat.label}
              </h3>
              <div className="flex flex-wrap gap-3">
                {cat.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="group flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-border bg-card hover:border-accent/40 hover:shadow-md hover:shadow-accent/5 transition-all duration-300"
                  >
                    {"emoji" in tool && tool.emoji ? (
                      <span className="text-xl">{tool.emoji}</span>
                    ) : (
                      <img
                        src={(tool as { logo: string }).logo}
                        alt={tool.name}
                        className={`w-6 h-6 object-contain ${
                          DARK_LOGOS.includes(tool.name) ? "dark:brightness-0 dark:invert" : "dark:brightness-110"
                        }`}
                        loading="lazy"
                      />
                    )}
                    <span className="text-sm font-medium text-foreground whitespace-nowrap">
                      {tool.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
