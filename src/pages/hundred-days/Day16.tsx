import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, Wrench, ExternalLink } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const docsAsCodePrinciples = [
  { title: "Docs Live With Code", desc: "Documentation resides in the same repo as the code it describes. PRs update both code and docs atomically." },
  { title: "Rendered Automatically", desc: "A CI pipeline builds and publishes docs on every merge — no manual publishing steps." },
  { title: "Versioned Together", desc: "Docs and code share the same version history. You can always see what the docs said for any release." },
  { title: "Reviewed Together", desc: "Code reviews include documentation changes. No code ships without updated docs." },
];

const mkdocsExample = `# mkdocs.yml — placed in your service repo
site_name: Payment Service
nav:
  - Overview: index.md
  - Architecture: architecture.md
  - API Reference: api.md
  - Runbooks:
    - Incident Response: runbooks/incidents.md
    - Scaling: runbooks/scaling.md
  - ADRs:
    - ADR-001 Database Choice: adrs/001-database.md

plugins:
  - techdocs-core

markdown_extensions:
  - admonition
  - codehilite
  - toc:
      permalink: true`;

const techDocsSetup = [
  "Add an mkdocs.yml to your service repo root",
  "Write docs in Markdown under a /docs directory",
  "Add the backstage.io/techdocs-ref annotation to your catalog-info.yaml",
  "Configure TechDocs to build on CI (recommended) or at read-time",
  "Docs appear automatically in your Backstage portal under each service",
];

const docTypes = [
  { type: "README", purpose: "Quick orientation — what is this, how to run it, how to contribute", audience: "New contributors" },
  { type: "Architecture Decision Records", purpose: "Capture the why behind technical decisions for future reference", audience: "Current & future team members" },
  { type: "API Reference", purpose: "Auto-generated from OpenAPI/GraphQL specs — endpoints, types, examples", audience: "API consumers" },
  { type: "Runbooks", purpose: "Step-by-step guides for operational tasks — incidents, scaling, debugging", audience: "On-call engineers" },
  { type: "Onboarding Guide", purpose: "Getting started for new team members — setup, architecture overview, key contacts", audience: "New hires" },
];

const resources = [
  { label: "Backstage TechDocs", url: "https://backstage.io/docs/features/techdocs/" },
  { label: "MkDocs", url: "https://www.mkdocs.org" },
  { label: "Docs as Code (Write the Docs)", url: "https://www.writethedocs.org/guide/docs-as-code/" },
  { label: "ADR GitHub", url: "https://adr.github.io" },
];

export default function Day16() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-xs text-muted-foreground">Day 16 of 100</span>
        </div>
      </header>

      <article className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Day 16 · Developer Portals & Catalogs
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            TechDocs & Documentation-as-Code
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            The best documentation lives next to the code it describes, is version-controlled, and rendered automatically. Today we explore the docs-as-code philosophy and how TechDocs brings it to life inside Backstage.
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Docs-as-Code Principles</h2>
              <div className="grid gap-3">
                {docsAsCodePrinciples.map((p) => (
                  <div key={p.title} className="p-4 rounded-xl bg-secondary/50 border border-border">
                    <h4 className="text-sm font-semibold text-foreground mb-1">{p.title}</h4>
                    <p className="text-sm text-muted-foreground">{p.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">MkDocs Configuration Example</h2>
              <pre className="p-4 rounded-xl bg-secondary/50 border border-border text-sm overflow-x-auto">
                <code>{mkdocsExample}</code>
              </pre>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Setting Up TechDocs in Backstage</h2>
              <ol className="space-y-2">
                {techDocsSetup.map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-accent/10 text-accent font-bold text-xs flex items-center justify-center">{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Essential Documentation Types</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-2 pr-4 text-foreground font-semibold">Type</th>
                      <th className="text-left py-2 pr-4 text-foreground font-semibold">Purpose</th>
                      <th className="text-left py-2 text-foreground font-semibold">Audience</th>
                    </tr>
                  </thead>
                  <tbody>
                    {docTypes.map((d) => (
                      <tr key={d.type} className="border-b border-border/50">
                        <td className="py-2 pr-4 font-medium text-foreground">{d.type}</td>
                        <td className="py-2 pr-4 text-muted-foreground">{d.purpose}</td>
                        <td className="py-2 text-muted-foreground text-xs">{d.audience}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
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

            <DayExtra day={16} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Pick one service in your org. Add an mkdocs.yml and a /docs folder with at least a README, architecture overview, and one runbook. Set up a CI step to build the docs. Measure: how much faster can a new developer understand this service compared to before?
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/15" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 15
            </Link>
            <Link to="/100-days/day/17" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 17 <ArrowRight size={16} />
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
