import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, ExternalLink, Zap } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const selfServiceCapabilities = [
  { capability: "Environment Provisioning", desc: "Spin up dev/staging environments on demand without waiting for ops.", example: "\"Create a new staging environment\" → Kubernetes namespace + DB + secrets in 5 minutes" },
  { capability: "Service Creation", desc: "Bootstrap new services from templates with CI/CD, monitoring, and docs pre-configured.", example: "\"Create new Node.js API\" → Repo + pipeline + Dockerfile + K8s manifests" },
  { capability: "Database Provisioning", desc: "Request managed databases with proper sizing, backups, and access controls.", example: "\"I need a PostgreSQL database\" → RDS instance + connection string in Vault" },
  { capability: "Access & Permissions", desc: "Request access to tools, clusters, or services through automated approval workflows.", example: "\"Grant me read access to prod logs\" → Auto-approved with time-bound access" },
];

const selfServiceAntiPatterns = [
  { pattern: "Ticket-Driven Everything", fix: "Replace tickets with self-service actions that have built-in guardrails." },
  { pattern: "No Guardrails", fix: "Self-service without limits leads to sprawl. Add quotas, naming conventions, and auto-cleanup." },
  { pattern: "Too Many Options", fix: "Offer curated choices, not infinite configuration. 3 database sizes, not 50." },
  { pattern: "No Visibility", fix: "Platform teams need dashboards showing what's been provisioned and by whom." },
];

const implementationSteps = [
  "Identify the top 5 requests that generate tickets or Slack messages",
  "For each, design a self-service workflow with clear inputs and outputs",
  "Add guardrails: quotas, naming conventions, cost limits, auto-expiry",
  "Build approval gates only where compliance requires them",
  "Create dashboards for visibility into self-service usage",
  "Measure time-to-provision before and after — target 90% reduction",
];

const resources = [
  { label: "Backstage Software Templates", url: "https://backstage.io/docs/features/software-templates/" },
  { label: "Port Self-Service Actions", url: "https://docs.port.io/workflows/actions-and-automations/create-self-service-experiences/" },
  { label: "HCP Terraform No-Code Provisioning", url: "https://developer.hashicorp.com/terraform/cloud-docs" },
];

export default function Day23() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-sm font-medium text-accent">Day 23 / 100</span>
        </div>
      </header>

      <article className="py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <span className="text-sm font-medium text-accent">Phase 3 · Internal Developer Platforms</span>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">Self-Service Infrastructure</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              The ultimate promise of a platform is self-service: developers can provision what they need without filing tickets or waiting for another team. Today we explore what true self-service looks like and how to build it responsibly.
            </p>
          </div>

          <div className="space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Zap size={20} className="text-accent" /> Self-Service Capabilities
              </h2>
              <div className="space-y-4">
                {selfServiceCapabilities.map((c) => (
                  <div key={c.capability} className="p-4 rounded-xl bg-card border border-border">
                    <h3 className="font-semibold text-foreground text-sm mb-1">{c.capability}</h3>
                    <p className="text-sm text-muted-foreground mb-2">{c.desc}</p>
                    <p className="text-xs text-muted-foreground italic">Example: {c.example}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Anti-Patterns to Avoid</h2>
              <div className="space-y-3">
                {selfServiceAntiPatterns.map((a) => (
                  <div key={a.pattern} className="p-4 rounded-xl bg-secondary/50 border border-border">
                    <h4 className="font-medium text-foreground text-sm mb-1">❌ {a.pattern}</h4>
                    <p className="text-xs text-muted-foreground">✅ {a.fix}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Implementation Roadmap</h2>
              <ol className="space-y-2">
                {implementationSteps.map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span className="w-6 h-6 rounded-full bg-accent/10 text-accent text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Resources</h2>
              <ul className="space-y-2">
                {resources.map((r) => (
                  <li key={r.url}>
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-accent hover:underline">
                      <ExternalLink size={14} /> {r.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            <DayExtra day={23} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Audit your team's ticket queue. Identify the top 3 recurring infrastructure requests and design a self-service workflow for the most common one. Define inputs, outputs, guardrails, and approval requirements.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/22" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 22
            </Link>
            <Link to="/100-days/day/24" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 24 <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </article>

      <footer className="py-8 px-4 sm:px-6 border-t border-border">
        <div className="max-w-3xl mx-auto text-center">
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            ← Back to homepage
          </Link>
        </div>
      </footer>
    </div>
  );
}
