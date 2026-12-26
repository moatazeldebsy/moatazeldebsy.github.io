import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, Wrench, ExternalLink } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const backstageComponents = [
  { title: "Software Catalog", desc: "The backbone — a centralized registry of all software components, APIs, resources, and their relationships defined via YAML descriptor files (catalog-info.yaml)." },
  { title: "Software Templates", desc: "Scaffolding engine that creates new repos from predefined templates with CI/CD, docs, and best practices baked in." },
  { title: "TechDocs", desc: "Documentation-as-code system that renders Markdown docs from your repos directly in the portal using MkDocs." },
  { title: "Search", desc: "Unified search across the catalog, docs, and any integrated data source via pluggable search backends." },
  { title: "Plugins", desc: "Modular extension system — community and custom plugins for Kubernetes, CI/CD, cloud providers, monitoring, and more." },
];

const catalogYamlExample = `apiVersion: backstage.io/v1alpha1
kind: Component
metadata:
  name: payment-service
  description: Handles payment processing
  annotations:
    github.com/project-slug: org/payment-service
    backstage.io/techdocs-ref: dir:.
spec:
  type: service
  lifecycle: production
  owner: team-payments
  system: checkout
  providesApis:
    - payment-api
  consumesApis:
    - user-api`;

const plugins = [
  { name: "Kubernetes", desc: "View pod status, deployments, and logs for services directly in the catalog." },
  { name: "GitHub Actions", desc: "See CI/CD pipeline status and trigger workflows from the portal." },
  { name: "PagerDuty", desc: "View on-call schedules and incidents alongside service information." },
  { name: "SonarQube", desc: "Display code quality metrics and security findings per service." },
  { name: "Cost Insights", desc: "Track cloud spend per service and identify cost optimization opportunities." },
];

const resources = [
  { label: "Backstage.io Docs", url: "https://backstage.io/docs" },
  { label: "Backstage Plugin Marketplace", url: "https://backstage.io/plugins" },
  { label: "Backstage GitHub Repo", url: "https://github.com/backstage/backstage" },
  { label: "Roadie (Managed Backstage)", url: "https://roadie.io" },
];

export default function Day12() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-xs text-muted-foreground">Day 12 of 100</span>
        </div>
      </header>

      <article className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Day 12 · Developer Portals & Catalogs
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            Introduction to Backstage
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Backstage is Spotify's open-source developer portal framework, now a CNCF incubating project. It has become the de facto standard for building internal developer portals. Let's explore its architecture, core features, and how to get started.
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Why Backstage?</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Before Backstage, Spotify had over 200 microservices with scattered documentation, inconsistent tooling, and no central place to discover services. Backstage solved this by creating a single portal that unifies the developer experience. Key benefits:
              </p>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• <strong className="text-foreground">Centralized discovery</strong> — Find any service, API, or team in seconds</li>
                <li>• <strong className="text-foreground">Golden paths</strong> — Standardized templates for new services</li>
                <li>• <strong className="text-foreground">Extensible</strong> — 100+ community plugins, easy to build custom ones</li>
                <li>• <strong className="text-foreground">Open-source</strong> — No vendor lock-in, large community</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Core Components</h2>
              <div className="grid gap-3">
                {backstageComponents.map((c) => (
                  <div key={c.title} className="p-4 rounded-xl bg-secondary/50 border border-border">
                    <h4 className="text-sm font-semibold text-foreground mb-1">{c.title}</h4>
                    <p className="text-sm text-muted-foreground">{c.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">The Catalog Descriptor: catalog-info.yaml</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Every component in Backstage is described by a YAML file in its repository. This is how the catalog knows about your services:
              </p>
              <pre className="p-4 rounded-xl bg-secondary/50 border border-border text-sm overflow-x-auto">
                <code>{catalogYamlExample}</code>
              </pre>
              <p className="text-sm text-muted-foreground mt-3">
                This declarative approach means the catalog stays in sync with your code — no manual updates needed.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-2 mb-3">
                <Wrench size={18} className="text-accent" />
                <h2 className="text-xl font-semibold text-foreground">Popular Plugins</h2>
              </div>
              <div className="grid gap-3">
                {plugins.map((p) => (
                  <div key={p.name} className="p-3 rounded-xl bg-card border border-border">
                    <h4 className="text-sm font-semibold text-foreground mb-1">{p.name}</h4>
                    <p className="text-xs text-muted-foreground">{p.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Getting Started</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The fastest way to try Backstage is with the CLI:
              </p>
              <pre className="p-4 rounded-xl bg-secondary/50 border border-border text-sm overflow-x-auto">
                <code>npx @backstage/create-app@latest</code>
              </pre>
              <p className="text-sm text-muted-foreground mt-3">
                This scaffolds a full Backstage app with the catalog, TechDocs, and a development server. From there, add your services via catalog-info.yaml files and install plugins for your infrastructure.
              </p>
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

            <DayExtra day={12} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Scaffold a local Backstage instance using the CLI. Register one of your existing services by creating a catalog-info.yaml file. Explore the default UI and identify which plugins would be most valuable for your team.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/11" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 11
            </Link>
            <Link to="/100-days/day/13" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 13 <ArrowRight size={16} />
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
