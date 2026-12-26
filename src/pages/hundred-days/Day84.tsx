import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, ExternalLink } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const radarRings = [
  { ring: "Adopt", desc: "Proven, recommended for use across the org. Default choice for new projects." },
  { ring: "Trial", desc: "Worth pursuing — use on real projects that can absorb risk. Gather evidence." },
  { ring: "Assess", desc: "Promising. Explore in spikes or experiments before committing." },
  { ring: "Hold", desc: "Avoid for new work. Existing usage may continue but should plan migration." },
];

const practices = [
  "Run the radar review quarterly with reps from platform, product, and security — never as a one-team decision.",
  "Every Trial → Adopt move requires evidence: an ADR with a real-project case study and known limits.",
  "Publish ADRs in-repo as Markdown (one per decision) — they're versioned, reviewable, and discoverable in Backstage.",
  "An ADR is short: Context, Decision, Consequences. If it's longer than 1 page, it's not a decision — it's a design doc.",
  "When something moves to Hold, attach a migration owner and a deprecation timeline — never just a 'don't use this' note.",
];

const adrTemplate = `# ADR-0042: Adopt OpenTelemetry as standard tracing API

Status: Accepted (2025-04-12)

## Context
Teams use 4 different tracing libraries. Cross-service traces break.
Vendor lock-in to one APM is a risk for cost negotiations.

## Decision
Adopt OpenTelemetry SDK + Collector as the single standard for all
new and refactored services. Existing libraries move to Hold.

## Consequences
+ Vendor-portable telemetry; consistent trace context propagation.
+ One on-call runbook for instrumentation issues.
- 6-month migration window for ~30 services; staffing impact.
- Some legacy plugins not yet OTel-compatible (tracked in #plat-1234).`;

const resources = [
  { label: "ThoughtWorks Tech Radar", url: "https://www.thoughtworks.com/radar" },
  { label: "Build Your Own Radar", url: "https://www.thoughtworks.com/radar/byor" },
  { label: "ADR GitHub Org", url: "https://adr.github.io" },
  { label: "Backstage Tech Radar Plugin", url: "https://github.com/backstage/community-plugins/tree/main/workspaces/tech-radar" },
];

export default function Day84() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-xs text-muted-foreground">Day 84 of 100</span>
        </div>
      </header>

      <article className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Day 84 · Scaling & Culture
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            Tech Radar & ADRs — Governance That Scales
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Strong governance isn't a 50-page standards doc nobody reads. It's two lightweight artifacts: a Tech Radar that signals what to use, and Architecture Decision Records that capture why.
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">The Tech Radar Rings</h2>
              <div className="space-y-3">
                {radarRings.map((r) => (
                  <div key={r.ring} className="p-4 rounded-xl bg-card border border-border">
                    <h4 className="text-sm font-semibold text-foreground mb-1">{r.ring}</h4>
                    <p className="text-sm text-muted-foreground">{r.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Anatomy of a Good ADR</h2>
              <pre className="p-4 rounded-xl bg-card border border-border text-xs text-muted-foreground overflow-x-auto"><code>{adrTemplate}</code></pre>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Best Practices</h2>
              <ul className="space-y-2">
                {practices.map((p, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-accent/10 text-accent font-bold text-xs flex items-center justify-center mt-0.5">{i + 1}</span>
                    <span className="text-sm">{p}</span>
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

            <DayExtra day={84} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Pick one architectural decision your org has made implicitly in the last 6 months. Write it up as a 1-page ADR using the template above. Share it for review — notice how many people had a different mental model.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/83" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 83
            </Link>
            <Link to="/100-days/day/85" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 85 <ArrowRight size={16} />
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
