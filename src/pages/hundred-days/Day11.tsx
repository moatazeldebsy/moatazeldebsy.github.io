import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, Wrench, ExternalLink } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const portalCapabilities = [
  { title: "Service Catalog", desc: "A searchable registry of all services, libraries, and infrastructure components with ownership and metadata." },
  { title: "Software Templates", desc: "Golden-path scaffolding that lets developers spin up new services, pipelines, and environments in minutes." },
  { title: "Documentation Hub", desc: "Centralized, searchable docs surfaced from repos — no more hunting through wikis and Confluence." },
  { title: "Self-Service Actions", desc: "One-click workflows for provisioning infrastructure, creating repos, managing secrets, and more." },
  { title: "API Discovery", desc: "Browse, search, and test internal APIs with auto-generated documentation from OpenAPI specs." },
  { title: "Scorecards & Standards", desc: "Track service health, compliance, and adherence to engineering standards at a glance." },
];

const portalTools = [
  { name: "Backstage", desc: "Spotify's open-source developer portal framework. Highly extensible with a rich plugin ecosystem.", url: "https://backstage.io" },
  { name: "Port", desc: "No-code internal developer portal with blueprints, self-service actions, and scorecards.", url: "https://www.port.io" },
  { name: "Cortex", desc: "Service catalog and developer portal focused on operational maturity and scorecards.", url: "https://cortex.io" },
  { name: "OpsLevel", desc: "Service ownership platform with catalog, scorecards, and self-service capabilities.", url: "https://opslevel.com" },
];

const antiPatterns = [
  { pattern: "Portal as a Wiki", fix: "A portal should be dynamic — pulling live data from your systems, not static pages that go stale." },
  { pattern: "Build It and They Will Come", fix: "Adoption requires intentional developer advocacy, onboarding flows, and integration into existing workflows." },
  { pattern: "Everything Portal", fix: "Start with one high-value use case (e.g., service catalog) and expand gradually based on feedback." },
];

const resources = [
  { label: "Backstage.io", url: "https://backstage.io" },
  { label: "The Developer Portal Landscape", url: "https://internaldeveloperplatform.org/developer-portals/" },
  { label: "CNCF Platforms White Paper", url: "https://tag-app-delivery.cncf.io/whitepapers/platforms/" },
];

export default function Day11() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-xs text-muted-foreground">Day 11 of 100</span>
        </div>
      </header>

      <article className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Day 11 · Developer Portals & Catalogs
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            What is a Developer Portal?
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            A developer portal is the front door to your platform — a single pane of glass where developers discover services, read documentation, scaffold new projects, and trigger self-service workflows. Today we explore what makes a great portal and why it matters.
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Why Developer Portals Matter</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                As organizations scale, knowledge becomes fragmented. Developers waste hours searching for service owners, API docs, and deployment procedures. A developer portal solves this by centralizing discovery, reducing cognitive load, and providing golden paths for common tasks.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                The best portals don't just aggregate information — they provide <strong className="text-foreground">actionable workflows</strong>. Instead of reading a wiki on how to create a service, developers click a button and get a production-ready repo in minutes.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Core Portal Capabilities</h2>
              <div className="grid gap-3">
                {portalCapabilities.map((c) => (
                  <div key={c.title} className="p-4 rounded-xl bg-secondary/50 border border-border">
                    <h4 className="text-sm font-semibold text-foreground mb-1">{c.title}</h4>
                    <p className="text-sm text-muted-foreground">{c.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Portal vs. Catalog vs. Platform</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                These terms are often used interchangeably, but they have distinct meanings:
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><strong className="text-foreground">Service Catalog:</strong> A registry of services with metadata, ownership, and dependencies. It's the data layer.</li>
                <li><strong className="text-foreground">Developer Portal:</strong> The UI layer that surfaces the catalog alongside docs, templates, and workflows.</li>
                <li><strong className="text-foreground">Internal Developer Platform (IDP):</strong> The full stack — portal, catalog, CI/CD, infrastructure abstractions, and self-service capabilities.</li>
              </ul>
            </section>

            <section>
              <div className="flex items-center gap-2 mb-3">
                <Wrench size={18} className="text-accent" />
                <h2 className="text-xl font-semibold text-foreground">Portal Tools Landscape</h2>
              </div>
              <div className="grid gap-3">
                {portalTools.map((t) => (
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
              <h2 className="text-xl font-semibold text-foreground mb-3">Common Anti-Patterns</h2>
              <div className="space-y-3">
                {antiPatterns.map((a) => (
                  <div key={a.pattern} className="p-4 rounded-xl bg-card border border-border">
                    <h4 className="text-sm font-semibold text-foreground mb-1">❌ {a.pattern}</h4>
                    <p className="text-sm text-muted-foreground">✅ {a.fix}</p>
                  </div>
                ))}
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

            <DayExtra day={11} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Audit your organization's current "portal" landscape. Where do developers go to find services, docs, and APIs today? List every tool, wiki, and Slack channel they rely on. This inventory is the starting point for your portal strategy.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/10" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 10
            </Link>
            <Link to="/100-days/day/12" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 12 <ArrowRight size={16} />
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
