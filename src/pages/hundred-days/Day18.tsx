import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, ExternalLink } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const searchLayers = [
  { title: "Service Discovery", desc: "Find any microservice, library, or infrastructure component by name, owner, tag, or technology." },
  { title: "Documentation Search", desc: "Full-text search across all TechDocs, READMEs, runbooks, and ADRs from a single search bar." },
  { title: "API Discovery", desc: "Search for APIs by endpoint, method, schema type, or consumer/provider relationships." },
  { title: "People & Teams", desc: "Find who owns what, who's on-call, and which team to contact for a given domain." },
  { title: "Knowledge Search", desc: "Surface relevant Slack threads, incident postmortems, and decision records alongside technical docs." },
];

const taggingStrategies = [
  { strategy: "Domain Tags", examples: "payments, checkout, identity, notifications", purpose: "Group services by business domain" },
  { strategy: "Technology Tags", examples: "nodejs, python, go, react", purpose: "Filter by tech stack" },
  { strategy: "Tier Tags", examples: "tier-1, tier-2, tier-3", purpose: "Indicate criticality for incident prioritization" },
  { strategy: "Lifecycle Tags", examples: "production, experimental, deprecated", purpose: "Track service maturity" },
  { strategy: "Compliance Tags", examples: "pci, hipaa, soc2, gdpr", purpose: "Track regulatory requirements" },
];

const improvingDiscoverability = [
  "Enforce metadata standards — require tags, descriptions, and owners for every catalog entry",
  "Auto-index documentation — set up CI to publish TechDocs on every merge",
  "Cross-reference entities — link services to their APIs, teams, and infrastructure",
  "Add search to daily workflows — integrate portal search into Slack, IDE plugins, and CLI tools",
  "Track search analytics — what are developers searching for? What queries return no results?",
  "Create curated collections — 'Getting started with payments', 'All authentication services'",
];

const resources = [
  { label: "Backstage Search Platform", url: "https://backstage.io/docs/features/search/" },
  { label: "Port.io Blog", url: "https://www.port.io/blog" },
];

export default function Day18() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-xs text-muted-foreground">Day 18 of 100</span>
        </div>
      </header>

      <article className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Day 18 · Developer Portals & Catalogs
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            Search & Discoverability
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            If developers can't find it, it doesn't exist. A portal is only as valuable as its search experience. Today we explore how to make services, docs, APIs, and knowledge instantly discoverable across your organization.
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Layers of Search</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Great developer portals don't just search one index — they unify multiple types of information into a single search experience:
              </p>
              <div className="grid gap-3">
                {searchLayers.map((l) => (
                  <div key={l.title} className="p-4 rounded-xl bg-secondary/50 border border-border">
                    <h4 className="text-sm font-semibold text-foreground mb-1">{l.title}</h4>
                    <p className="text-sm text-muted-foreground">{l.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Tagging Strategies</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Tags are the backbone of discoverability. Define a consistent taxonomy:
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-2 pr-4 text-foreground font-semibold">Strategy</th>
                      <th className="text-left py-2 pr-4 text-foreground font-semibold">Examples</th>
                      <th className="text-left py-2 text-foreground font-semibold">Purpose</th>
                    </tr>
                  </thead>
                  <tbody>
                    {taggingStrategies.map((t) => (
                      <tr key={t.strategy} className="border-b border-border/50">
                        <td className="py-2 pr-4 font-medium text-foreground">{t.strategy}</td>
                        <td className="py-2 pr-4 text-muted-foreground font-mono text-xs">{t.examples}</td>
                        <td className="py-2 text-muted-foreground">{t.purpose}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Improving Discoverability</h2>
              <ul className="space-y-2">
                {improvingDiscoverability.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-accent mt-0.5">→</span> {item}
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

            <DayExtra day={18} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Ask 5 developers: "How do you find the owner of a service you've never worked with?" and "How do you find API documentation for an internal service?" Document the answers. The gap between their current experience and "I search in the portal" is your opportunity.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/17" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 17
            </Link>
            <Link to="/100-days/day/19" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 19 <ArrowRight size={16} />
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
