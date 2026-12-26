import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, ExternalLink, Route } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const goldenPathPrinciples = [
  { principle: "Opinionated but Not Mandatory", desc: "Golden paths are strongly recommended defaults, not enforced mandates. Developers can deviate when they have a good reason." },
  { principle: "Right Thing = Easy Thing", desc: "Security, observability, and best practices should come built-in, not bolted-on." },
  { principle: "Guardrails Over Gates", desc: "Prevent bad outcomes proactively rather than blocking with approval processes." },
  { principle: "Continuously Maintained", desc: "Golden paths must evolve. Stale paths become the old thing everyone works around." },
];

const goldenPathExamples = [
  { path: "New Microservice", includes: "Service template, CI/CD pipeline, Dockerfile, Kubernetes manifests, monitoring dashboards, runbook skeleton" },
  { path: "New Frontend App", includes: "React/Next.js scaffold, build pipeline, CDN config, feature flag setup, analytics hooks" },
  { path: "New Data Pipeline", includes: "Airflow DAG template, data quality checks, schema registry entry, access controls" },
  { path: "Database Provisioning", includes: "Managed DB instance, automated backups, connection pooling, secrets injection, monitoring alerts" },
];

const guardrailsVsGates = [
  { aspect: "Speed", guardrails: "Developers move fast with safety nets", gates: "Developers wait for approvals" },
  { aspect: "Trust", guardrails: "Trust developers with boundaries", gates: "Assume developers make mistakes" },
  { aspect: "Scalability", guardrails: "Automated, scales with org", gates: "Manual, bottleneck as org grows" },
  { aspect: "Example", guardrails: "Auto-reject PRs with secrets in code", gates: "Security team reviews every PR" },
];

const resources = [
  { label: "Netflix Paved Road", url: "https://netflixtechblog.com" },
  { label: "Spotify Golden Path", url: "https://engineering.atspotify.com/2020/08/how-we-use-golden-paths-to-solve-fragmentation-in-our-software-ecosystem/" },
  { label: "Humanitec - Golden Paths", url: "https://humanitec.com/blog" },
];

export default function Day22() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-sm font-medium text-accent">Day 22 / 100</span>
        </div>
      </header>

      <article className="py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <span className="text-sm font-medium text-accent">Phase 3 · Internal Developer Platforms</span>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">Golden Paths & Paved Roads</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Golden paths (or paved roads) are opinionated, well-supported workflows that make the right thing the easy thing. They're the backbone of a great developer platform — reducing decision fatigue while encoding best practices.
            </p>
          </div>

          <div className="space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Route size={20} className="text-accent" /> Core Principles
              </h2>
              <div className="space-y-3">
                {goldenPathPrinciples.map((p) => (
                  <div key={p.principle} className="p-4 rounded-xl bg-card border border-border">
                    <h3 className="font-semibold text-foreground text-sm mb-1">{p.principle}</h3>
                    <p className="text-sm text-muted-foreground">{p.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">Golden Path Examples</h2>
              <div className="space-y-3">
                {goldenPathExamples.map((g) => (
                  <div key={g.path} className="p-4 rounded-xl bg-secondary/50 border border-border">
                    <h4 className="font-medium text-foreground text-sm mb-1">{g.path}</h4>
                    <p className="text-xs text-muted-foreground">{g.includes}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Guardrails vs. Gates</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-border rounded-lg overflow-hidden">
                  <thead className="bg-secondary/50">
                    <tr>
                      <th className="text-left p-3 font-medium text-foreground">Aspect</th>
                      <th className="text-left p-3 font-medium text-foreground">Guardrails ✅</th>
                      <th className="text-left p-3 font-medium text-foreground">Gates ⛔</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {guardrailsVsGates.map((row) => (
                      <tr key={row.aspect}>
                        <td className="p-3 font-medium text-foreground">{row.aspect}</td>
                        <td className="p-3 text-muted-foreground">{row.guardrails}</td>
                        <td className="p-3 text-muted-foreground">{row.gates}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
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

            <DayExtra day={22} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Map the top 3 developer workflows in your organization. For each, outline what a golden path would look like — what decisions would be pre-made, what tools pre-configured, and what guardrails pre-installed.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/21" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 21
            </Link>
            <Link to="/100-days/day/23" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 23 <ArrowRight size={16} />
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
