import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, Wrench, ExternalLink } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const templateBenefits = [
  { title: "Consistency", desc: "Every new service starts with the same structure, CI/CD pipeline, security scanning, and documentation." },
  { title: "Speed", desc: "Go from idea to production-ready repo in minutes instead of days of manual setup." },
  { title: "Best Practices Built-In", desc: "Linting, testing, monitoring, and deployment are configured from day one — not bolted on later." },
  { title: "Reduced Cognitive Load", desc: "Developers focus on business logic, not boilerplate infrastructure setup." },
];

const templateExample = `apiVersion: scaffolder.backstage.io/v1beta3
kind: Template
metadata:
  name: node-service
  title: Node.js Microservice
  description: Creates a production-ready Node.js service
spec:
  owner: platform-team
  type: service
  parameters:
    - title: Service Info
      properties:
        name:
          title: Service Name
          type: string
        owner:
          title: Owner Team
          type: string
          ui:field: OwnerPicker
    - title: Infrastructure
      properties:
        database:
          title: Database
          type: string
          enum: [postgres, mysql, none]
  steps:
    - id: fetch
      name: Fetch Template
      action: fetch:template
      input:
        url: ./skeleton
    - id: publish
      name: Create Repository
      action: publish:github
    - id: register
      name: Register in Catalog
      action: catalog:register`;

const scaffoldingTools = [
  { name: "Backstage Software Templates", desc: "Built-in scaffolding with multi-step wizards, parameter validation, and catalog registration.", url: "https://backstage.io/docs/features/software-templates/" },
  { name: "Cookiecutter", desc: "Language-agnostic project templating tool. Great for simpler use cases or non-Backstage environments.", url: "https://cookiecutter.readthedocs.io" },
  { name: "Yeoman", desc: "Node.js scaffolding ecosystem with a rich library of generators for various frameworks.", url: "https://yeoman.io" },
  { name: "Copier", desc: "Project templating that can also update existing projects when the template changes.", url: "https://copier.readthedocs.io/en/stable/" },
];

const goldenPathTips = [
  "Start with your most common service type (e.g., REST API with PostgreSQL)",
  "Include CI/CD pipeline, Dockerfile, monitoring config, and README template",
  "Add a catalog-info.yaml so new services are auto-registered in your portal",
  "Version your templates — breaking changes should be opt-in, not forced",
  "Collect feedback from template users and iterate regularly",
];

const resources = [
  { label: "Backstage Software Templates Docs", url: "https://backstage.io/docs/features/software-templates/" },
  { label: "Cookiecutter Docs", url: "https://cookiecutter.readthedocs.io" },
  { label: "Golden Paths at Scale", url: "https://engineering.atspotify.com/2020/08/how-we-use-golden-paths-to-solve-fragmentation-in-our-software-ecosystem/" },
];

export default function Day14() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-xs text-muted-foreground">Day 14 of 100</span>
        </div>
      </header>

      <article className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Day 14 · Developer Portals & Catalogs
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            Software Templates & Scaffolding
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Golden templates are one of the highest-impact platform capabilities. They let developers create new, production-ready services in minutes with best practices baked in from day one.
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Why Templates Matter</h2>
              <div className="grid gap-3">
                {templateBenefits.map((b) => (
                  <div key={b.title} className="p-4 rounded-xl bg-secondary/50 border border-border">
                    <h4 className="text-sm font-semibold text-foreground mb-1">{b.title}</h4>
                    <p className="text-sm text-muted-foreground">{b.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Anatomy of a Backstage Template</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Backstage templates are defined in YAML and support multi-step wizards with parameter validation, conditional fields, and automated actions:
              </p>
              <pre className="p-4 rounded-xl bg-secondary/50 border border-border text-sm overflow-x-auto">
                <code>{templateExample}</code>
              </pre>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">What a Golden Path Includes</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                A golden-path template isn't just code scaffolding — it's the entire developer experience for a new service:
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• <strong className="text-foreground">Application code</strong> — Framework boilerplate with health checks, structured logging</li>
                <li>• <strong className="text-foreground">CI/CD pipeline</strong> — Build, test, scan, deploy pipeline pre-configured</li>
                <li>• <strong className="text-foreground">Infrastructure-as-Code</strong> — Terraform/Pulumi for databases, queues, etc.</li>
                <li>• <strong className="text-foreground">Observability</strong> — Metrics, tracing, and alerting configured</li>
                <li>• <strong className="text-foreground">Documentation</strong> — README, ADRs, and TechDocs setup</li>
                <li>• <strong className="text-foreground">Security</strong> — SAST/DAST scanning, dependency checking</li>
                <li>• <strong className="text-foreground">Catalog registration</strong> — Auto-registered in the service catalog</li>
              </ul>
            </section>

            <section>
              <div className="flex items-center gap-2 mb-3">
                <Wrench size={18} className="text-accent" />
                <h2 className="text-xl font-semibold text-foreground">Scaffolding Tools</h2>
              </div>
              <div className="grid gap-3">
                {scaffoldingTools.map((t) => (
                  <div key={t.name} className="p-4 rounded-xl bg-card border border-border">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-semibold text-foreground">{t.name}</h4>
                      <a href={t.url} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                        <ExternalLink size={13} />
                      </a>
                    </div>
                    <p className="text-sm text-muted-foreground">{t.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Tips for Great Templates</h2>
              <ul className="space-y-2">
                {goldenPathTips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-accent mt-0.5">→</span> {tip}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <div className="flex items-center gap-2 mb-3">
                <BookOpen size={18} className="text-accent" />
                <h2 className="text-xl font-semibold text-foreground">Resources</h2>
              </div>
              <ul className="space-y-2">
                {resources.map((r) => (
                  <li key={r.url}>
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline">
                      <ExternalLink size={13} /> {r.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            <DayExtra day={14} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Pick your organization's most common service type. Document what a new developer needs to set up manually today — repo, CI/CD, infrastructure, monitoring, docs. That list is your golden-path template specification. Draft the template skeleton.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/13" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 13
            </Link>
            <Link to="/100-days/day/15" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 15 <ArrowRight size={16} />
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
