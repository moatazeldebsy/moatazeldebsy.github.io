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
      { name: "Kubernetes", logo: "/logos/kubernetes.svg" },
      { name: "Docker", logo: "/logos/docker.svg" },
      { name: "Terraform", logo: "/logos/terraform.svg" },
      
      { name: "Helm", logo: "/logos/helm.svg" },
      { name: "Backstage", logo: "/logos/backstage.svg" },
      { name: "AWS", logo: awsLogo },
      { name: "Crossplane", logo: "/logos/crossplane.svg" },
      { name: "Istio", logo: "/logos/istio.svg" },
      { name: "Cilium", logo: "/logos/cilium.svg" },
    ],
  },
  {
    label: "CI/CD & GitOps",
    tools: [
      { name: "GitHub Actions", logo: "/logos/github.svg" },
      { name: "CircleCI", logo: "/logos/circleci.svg" },
      { name: "ArgoCD", logo: "/logos/argocd.svg" },
    ],
  },
  {
    label: "Testing & Quality",
    tools: [
      { name: "Playwright", logo: "/logos/playwright.svg" },
      { name: "Selenium", logo: "/logos/selenium.svg" },
      { name: "Appium", logo: "/logos/appium.svg" },
      { name: "Mobilewright", logo: mobilewrightLogo },
      { name: "Espresso", emoji: "☕" },
      { name: "XCUITest", emoji: "🍎" },
    ],
  },
  {
    label: "Observability & SRE",
    tools: [
      { name: "Grafana", logo: "/logos/grafana.svg" },
      { name: "Prometheus", logo: "/logos/prometheus.svg" },
      { name: "Datadog", logo: "/logos/datadog.svg" },
      { name: "PagerDuty", logo: "/logos/pagerduty.svg" },
    ],
  },
  {
    label: "Security & Policy",
    tools: [
      { name: "SonarCloud", logo: "/logos/sonarcloud.svg" },
      { name: "Kyverno", logo: "/logos/kyverno.svg" },
      { name: "OPA / Gatekeeper", emoji: "🛡️" },
      { name: "Trivy", logo: "/logos/trivy.svg" },
      { name: "Checkov", emoji: "✅" },
      { name: "Vault", logo: "/logos/vault.svg" },
    ],
  },
  {
    label: "AI-Assisted Development",
    tools: [
      { name: "GitHub Copilot", logo: "/logos/github-copilot.svg" },
      { name: "Claude Code", logo: "/logos/claude-code.svg" },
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
      { name: "OpenCost", logo: "/logos/opencost.svg" },
    ],
  },
  {
    label: "Languages",
    tools: [
      { name: "TypeScript", logo: "/logos/typescript.svg" },
      { name: "Java", logo: "/logos/java.svg" },
      { name: "Go", logo: "/logos/go.svg" },
    ],
  },
  {
    label: "Databases & Messaging",
    tools: [
      { name: "PostgreSQL", logo: "/logos/postgresql.svg" },
      { name: "Redis", logo: "/logos/redis.svg" },
      { name: "Kafka", logo: "/logos/kafka.svg" },
    ],
  },
  {
    label: "DevEx & Developer Productivity",
    tools: [
      { name: "DX", emoji: "📊" },
      { name: "Gitpod", logo: "/logos/gitpod.svg" },
      { name: "DevPod", emoji: "📦" },
    ],
  },
  {
    label: "Documentation",
    tools: [
      { name: "TechDocs", logo: "/logos/backstage.svg" },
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
    <section id="techstack" className="py-12 md:py-16 section-padding bg-background">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <p className={`text-sm font-medium tracking-widest uppercase text-accent mb-3 ${reveal}`}>Tech Stack</p>
        <h2
          className={`text-3xl md:text-4xl font-bold text-foreground mb-8 leading-tight ${reveal}`}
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
