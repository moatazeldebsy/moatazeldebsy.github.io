import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, ExternalLink, FileCode } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const platformAPIDesignPrinciples = [
  { principle: "Developer-First Design", desc: "APIs should be intuitive for application developers, not just infrastructure engineers." },
  { principle: "Versioned Contracts", desc: "Every platform API is versioned. Breaking changes require a new version with a migration path." },
  { principle: "Self-Describing", desc: "APIs include documentation, examples, and error messages that help developers self-serve." },
  { principle: "Idempotent Operations", desc: "Repeated calls produce the same result. Critical for retry logic and reliability." },
  { principle: "Consistent Conventions", desc: "Use consistent naming, error formats, authentication, and pagination across all platform APIs." },
];

const contractTypes = [
  { type: "Resource Contracts", desc: "Define what developers can request: 'I need a PostgreSQL database with 10GB storage'", example: "Kubernetes CRDs, Crossplane composite resources, Terraform modules" },
  { type: "Service Level Contracts", desc: "Define what the platform promises: 'Databases will be provisioned within 5 minutes'", example: "SLOs, SLAs, platform guarantees" },
  { type: "Interface Contracts", desc: "Define how services interact with the platform: API specs, CLI commands, UI workflows", example: "OpenAPI specs, CLI documentation, SDK types" },
  { type: "Migration Contracts", desc: "Define how breaking changes are communicated and managed over time", example: "Deprecation timelines, migration guides, backward compatibility windows" },
];

const backwardCompatibilityTips = [
  "Add new fields as optional — never require new fields in existing versions",
  "Use deprecation warnings before removing features (minimum 2 release cycles)",
  "Provide migration tools and guides when introducing breaking changes",
  "Run old and new API versions in parallel during transition periods",
  "Test backward compatibility in CI — if old clients break, the build breaks",
];

const resources = [
  { label: "Google API Design Guide", url: "https://cloud.google.com/apis/design" },
  { label: "Kubernetes CRD Best Practices", url: "https://kubernetes.io/docs/concepts/extend-kubernetes/api-extension/custom-resources/" },
  { label: "Crossplane Composite Resources", url: "https://docs.crossplane.io/latest/composition/composite-resources/" },
];

export default function Day29() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-sm font-medium text-accent">Day 29 / 100</span>
        </div>
      </header>

      <article className="py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <span className="text-sm font-medium text-accent">Phase 3 · Internal Developer Platforms</span>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">Platform APIs & Contracts</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Your platform is only as good as its APIs. Clear, versioned, well-documented platform APIs and contracts create trust between platform teams and their developer customers.
            </p>
          </div>

          <div className="space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <FileCode size={20} className="text-accent" /> API Design Principles
              </h2>
              <div className="space-y-3">
                {platformAPIDesignPrinciples.map((p) => (
                  <div key={p.principle} className="p-4 rounded-xl bg-card border border-border">
                    <h3 className="font-semibold text-foreground text-sm mb-1">{p.principle}</h3>
                    <p className="text-sm text-muted-foreground">{p.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Types of Platform Contracts</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-border rounded-lg overflow-hidden">
                  <thead className="bg-secondary/50">
                    <tr>
                      <th className="text-left p-3 font-medium text-foreground">Contract Type</th>
                      <th className="text-left p-3 font-medium text-foreground">Description</th>
                      <th className="text-left p-3 font-medium text-foreground">Examples</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {contractTypes.map((c) => (
                      <tr key={c.type}>
                        <td className="p-3 font-medium text-foreground">{c.type}</td>
                        <td className="p-3 text-muted-foreground">{c.desc}</td>
                        <td className="p-3 text-muted-foreground">{c.example}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Backward Compatibility Tips</h2>
              <ul className="space-y-2">
                {backwardCompatibilityTips.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-accent mt-1">•</span> {tip}
                  </li>
                ))}
              </ul>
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

            <DayExtra day={29} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Document the implicit contracts your platform currently has with developers. What do developers expect from your platform? Formalize at least one contract with versioning, SLOs, and a deprecation policy.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/28" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 28
            </Link>
            <Link to="/100-days/day/30" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 30 <ArrowRight size={16} />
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
