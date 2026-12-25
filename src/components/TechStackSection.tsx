import { useState } from "react";
import awsLogo from "@/assets/aws-logo.svg";
import mobilewrightLogo from "@/assets/mobilewright-logo.webp";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

// Logos too dark to see on the dark theme; shown in white there.
const DARK_LOGOS = ["Helm", "AWS", "GitHub Actions", "CircleCI", "Trivy", "GitHub Copilot", "Claude Code", "Kafka"];

type Tool = { name: string; logo?: string; emoji?: string };

const categories: { label: string; tools: Tool[] }[] = [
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
    label: "Languages",
    tools: [
      { name: "TypeScript", logo: "https://cdn.simpleicons.org/typescript" },
      { name: "Java", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
      { name: "Go", logo: "https://cdn.simpleicons.org/go" },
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

const allTools = categories.flatMap((category) => category.tools);

// The main tools for each problem. Names must match the full list above.
const goals = [
  {
    title: "Give teams a paved road",
    desc: "Developers create and run services without waiting for another team.",
    tools: ["Backstage", "Kubernetes", "Terraform", "Crossplane", "Helm"],
  },
  {
    title: "Release safely",
    desc: "Every change is built, scanned and rolled out the same way.",
    tools: ["GitHub Actions", "ArgoCD", "Trivy", "Kyverno"],
  },
  {
    title: "Catch defects early",
    desc: "Web and mobile tests run on each change, before customers see it.",
    tools: ["Playwright", "Appium", "Selenium", "Mobilewright"],
  },
  {
    title: "See problems first",
    desc: "Teams know how their service is doing and who needs to act.",
    tools: ["Grafana", "Prometheus", "Datadog", "PagerDuty"],
  },
];

function ToolChip({ tool }: { tool: Tool }) {
  return (
    <li className="flex items-center gap-2.5 px-3.5 py-2 rounded-xl border border-border bg-background">
      {tool.logo ? (
        <img
          src={tool.logo}
          alt=""
          className={`w-5 h-5 object-contain ${
            DARK_LOGOS.includes(tool.name) ? "dark:brightness-0 dark:invert" : "dark:brightness-110"
          }`}
          loading="lazy"
        />
      ) : (
        <span aria-hidden="true">{tool.emoji}</span>
      )}
      <span className="text-sm font-medium text-foreground whitespace-nowrap">{tool.name}</span>
    </li>
  );
}

export default function TechStackSection() {
  const { ref, isVisible } = useScrollReveal();
  const [showAll, setShowAll] = useState(false);
  const reveal = isVisible ? "animate-fade-up" : "opacity-0";

  return (
    <section id="techstack" className="py-24 md:py-32 section-padding bg-secondary/30">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <p className={`text-sm font-medium tracking-widest uppercase text-accent mb-3 ${reveal}`}>Tech Stack</p>
        <h2
          className={`text-3xl md:text-4xl font-bold text-foreground mb-12 leading-tight ${reveal}`}
          style={{ animationDelay: "0.1s" }}
        >
          What I use to get there
        </h2>

        <div className="grid md:grid-cols-2 gap-5">
          {goals.map((goal, i) => (
            <div
              key={goal.title}
              className={`rounded-2xl border border-border bg-card p-6 md:p-7 ${reveal}`}
              style={{ animationDelay: `${0.2 + i * 0.08}s` }}
            >
              <h3 className="text-xl font-semibold text-foreground mb-2">{goal.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-5">{goal.desc}</p>
              <ul className="flex flex-wrap gap-2.5">
                {goal.tools.map((name) => (
                  <ToolChip key={name} tool={allTools.find((tool) => tool.name === name)!} />
                ))}
              </ul>
            </div>
          ))}
        </div>

        {showAll ? (
          <div className="mt-12 grid md:grid-cols-2 gap-x-10 gap-y-8">
            {categories.map((category) => (
              <div key={category.label}>
                <h3 className="text-sm font-semibold text-muted-foreground mb-3">{category.label}</h3>
                <ul className="flex flex-wrap gap-2.5">
                  {category.tools.map((tool) => (
                    <ToolChip key={tool.name} tool={tool} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center mt-8">
            <button
              onClick={() => setShowAll(true)}
              className="px-5 py-2.5 rounded-lg border border-border bg-card text-sm font-medium text-foreground hover:border-accent hover:text-accent transition-colors"
            >
              Show all {allTools.length} tools
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
