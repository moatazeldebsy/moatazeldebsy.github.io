import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, ExternalLink } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const ownershipPrinciples = [
  { title: "Every Service Has an Owner", desc: "No orphan services. Every component in your catalog must have a team or individual responsible for it." },
  { title: "Ownership is Explicit", desc: "Defined in code (catalog-info.yaml), not in someone's head or a spreadsheet. Machine-readable and always up to date." },
  { title: "Owners are Accountable", desc: "Owning a service means being responsible for its health, security, documentation, and on-call rotation." },
  { title: "Ownership Transfers are Formal", desc: "When teams change, ownership transfers should be documented and tracked — not silently abandoned." },
];

const metadataStandards = [
  { field: "name", desc: "Unique identifier for the component", example: "payment-service" },
  { field: "owner", desc: "Team or individual responsible", example: "team-payments" },
  { field: "lifecycle", desc: "Current state of the component", example: "production | experimental | deprecated" },
  { field: "system", desc: "Higher-level system this belongs to", example: "checkout" },
  { field: "type", desc: "Kind of component", example: "service | library | website" },
  { field: "tags", desc: "Searchable labels for categorization", example: "payments, critical, tier-1" },
  { field: "links", desc: "Relevant URLs (dashboards, runbooks)", example: "[{title: 'Dashboard', url: '...'}]" },
];

const catalogBenefits = [
  "Incident response: Instantly find the owner and on-call for any service",
  "Architecture visibility: Map dependencies and identify blast radius",
  "Compliance: Track which services meet security and reliability standards",
  "Onboarding: New developers understand the landscape in minutes, not weeks",
  "Decommissioning: Identify unused services and sunset them safely",
];

const resources = [
  { label: "Backstage System Model", url: "https://backstage.io/docs/features/software-catalog/system-model" },
  { label: "Backstage Software Catalog", url: "https://backstage.io/docs/features/software-catalog/" },
  { label: "Spotify Engineering Blog", url: "https://engineering.atspotify.com" },
];

export default function Day13() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-xs text-muted-foreground">Day 13 of 100</span>
        </div>
      </header>

      <article className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Day 13 · Developer Portals & Catalogs
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            Service Catalogs & Ownership
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            A service catalog is the foundation of any developer portal — a single source of truth for what exists, who owns it, and how it all connects. Today we dive into building catalogs that actually get used and defining ownership that sticks.
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">The Ownership Problem</h2>
              <p className="text-muted-foreground leading-relaxed">
                In most organizations, as the number of services grows, ownership becomes unclear. Services get created by teams that later reorg. Documentation goes stale. When an incident hits, the first 15 minutes are spent figuring out who to page. A well-maintained service catalog solves this by making ownership explicit, discoverable, and enforced.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Ownership Principles</h2>
              <div className="grid gap-3">
                {ownershipPrinciples.map((p) => (
                  <div key={p.title} className="p-4 rounded-xl bg-secondary/50 border border-border">
                    <h4 className="text-sm font-semibold text-foreground mb-1">{p.title}</h4>
                    <p className="text-sm text-muted-foreground">{p.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Essential Metadata Standards</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Standardize the metadata you require for every service. Here's a recommended starting set:
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-2 pr-4 text-foreground font-semibold">Field</th>
                      <th className="text-left py-2 pr-4 text-foreground font-semibold">Description</th>
                      <th className="text-left py-2 text-foreground font-semibold">Example</th>
                    </tr>
                  </thead>
                  <tbody>
                    {metadataStandards.map((m) => (
                      <tr key={m.field} className="border-b border-border/50">
                        <td className="py-2 pr-4 font-mono text-accent text-xs">{m.field}</td>
                        <td className="py-2 pr-4 text-muted-foreground">{m.desc}</td>
                        <td className="py-2 text-muted-foreground text-xs">{m.example}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Why Catalogs Matter</h2>
              <ul className="space-y-2">
                {catalogBenefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-accent mt-0.5">•</span> {b}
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

            <DayExtra day={13} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Identify 5 services in your organization and answer: Who owns each one? Is that ownership documented anywhere machine-readable? If not, draft a catalog-info.yaml for each. Track how long it takes — that time cost is what your catalog will eliminate for every future lookup.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/12" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 12
            </Link>
            <Link to="/100-days/day/14" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 14 <ArrowRight size={16} />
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
