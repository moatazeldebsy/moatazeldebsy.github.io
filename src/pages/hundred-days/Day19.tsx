import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, ExternalLink } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const adoptionPhases = [
  { phase: "Phase 1: Seed", desc: "Get 1-2 champion teams to adopt the portal. Solve their most painful problem first. Their success becomes your case study.", timeline: "Weeks 1–4" },
  { phase: "Phase 2: Grow", desc: "Expand to adjacent teams. Integrate the portal into existing workflows (Slack, CI/CD, onboarding). Make it the path of least resistance.", timeline: "Months 2–3" },
  { phase: "Phase 3: Scale", desc: "Make the portal the default starting point. Leadership endorsement, org-wide communications, and metrics dashboards.", timeline: "Months 4–6" },
  { phase: "Phase 4: Sustain", desc: "Continuous feedback loops, regular portal updates, deprecation of legacy tools. The portal becomes 'how we work here.'", timeline: "Ongoing" },
];

const adoptionTactics = [
  { tactic: "Solve a Real Pain Point First", desc: "Don't launch with everything. Find the single biggest friction point (e.g., 'who owns this service?') and nail it." },
  { tactic: "Integrate Into Existing Workflows", desc: "Add portal links to Slack bots, CI/CD outputs, incident tooling. Meet developers where they are." },
  { tactic: "Make It the Default", desc: "New services are created through the portal. Onboarding starts at the portal. Search starts at the portal." },
  { tactic: "Developer Advocacy", desc: "Assign a platform advocate who demos features, writes blog posts, and collects feedback in office hours." },
  { tactic: "Gamification & Scorecards", desc: "Track catalog completeness, documentation coverage, and production readiness. Celebrate top-performing teams." },
  { tactic: "Executive Sponsorship", desc: "Get leadership to reference the portal in all-hands. Top-down + bottom-up adoption is the winning formula." },
];

const adoptionMetrics = [
  { metric: "Daily Active Users (DAU)", what: "How many unique developers use the portal daily", target: ">50% of engineering" },
  { metric: "Catalog Coverage", what: "% of services registered with complete metadata", target: ">90%" },
  { metric: "Template Usage", what: "% of new services created via templates", target: ">80%" },
  { metric: "Search Success Rate", what: "% of searches that lead to a click (not a dead end)", target: ">70%" },
  { metric: "Time to First Deploy", what: "How fast a new developer ships their first change", target: "<1 week" },
  { metric: "NPS / Satisfaction", what: "Developer satisfaction score with the portal", target: ">40 NPS" },
];

const resources = [
  { label: "Platform as a Product (Thoughtworks)", url: "https://www.thoughtworks.com/radar/techniques/platform-engineering-product-teams" },
  { label: "Port.io Blog", url: "https://www.port.io/blog" },
];

export default function Day19() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-xs text-muted-foreground">Day 19 of 100</span>
        </div>
      </header>

      <article className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Day 19 · Developer Portals & Catalogs
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            Portal Adoption Strategies
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Building a developer portal is the easy part. Getting developers to actually use it — and keep using it — is the real challenge. Today we cover proven strategies for driving adoption from zero to org-wide.
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">The Adoption Roadmap</h2>
              <div className="space-y-3">
                {adoptionPhases.map((p) => (
                  <div key={p.phase} className="p-4 rounded-xl bg-secondary/50 border border-border">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-semibold text-foreground">{p.phase}</h4>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-accent/10 text-accent">{p.timeline}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{p.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Adoption Tactics</h2>
              <div className="grid gap-3">
                {adoptionTactics.map((t) => (
                  <div key={t.tactic} className="p-4 rounded-xl bg-card border border-border">
                    <h4 className="text-sm font-semibold text-foreground mb-1">{t.tactic}</h4>
                    <p className="text-sm text-muted-foreground">{t.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Metrics That Matter</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-2 pr-4 text-foreground font-semibold">Metric</th>
                      <th className="text-left py-2 pr-4 text-foreground font-semibold">What It Measures</th>
                      <th className="text-left py-2 text-foreground font-semibold">Target</th>
                    </tr>
                  </thead>
                  <tbody>
                    {adoptionMetrics.map((m) => (
                      <tr key={m.metric} className="border-b border-border/50">
                        <td className="py-2 pr-4 font-medium text-foreground">{m.metric}</td>
                        <td className="py-2 pr-4 text-muted-foreground">{m.what}</td>
                        <td className="py-2 text-accent text-xs font-mono">{m.target}</td>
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

            <DayExtra day={19} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Write a 30-day adoption plan for your portal. Identify 2 champion teams, define your first high-value use case, and set 3 measurable success criteria. Share the plan with your manager and the champion teams to get buy-in before you build.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/18" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 18
            </Link>
            <Link to="/100-days/day/20" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 20 <ArrowRight size={16} />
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
