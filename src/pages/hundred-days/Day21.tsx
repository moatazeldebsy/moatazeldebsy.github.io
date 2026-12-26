import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, ExternalLink, Layers } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const idpLayers = [
  { layer: "Developer Portal", desc: "The UI layer — where developers interact with the platform. Service catalogs, templates, docs, and dashboards.", examples: "Backstage, Port, Cortex" },
  { layer: "Platform Orchestrator", desc: "The brain — translates developer intent into infrastructure actions. Manages resource graphs and dependencies.", examples: "Humanitec, Kratix, Crossplane" },
  { layer: "Integration Layer", desc: "Connects the orchestrator to actual infrastructure providers, CI/CD tools, monitoring, and cloud APIs.", examples: "Terraform, Pulumi, Helm, ArgoCD" },
  { layer: "Resource Layer", desc: "The actual compute, storage, networking, and managed services that applications run on.", examples: "AWS, GCP, Azure, Kubernetes" },
];

const abstractionPrinciples = [
  { principle: "Right Level of Abstraction", desc: "Hide unnecessary complexity but don't hide important operational details developers need." },
  { principle: "Escape Hatches", desc: "Always provide a way for advanced users to go beyond the golden path when needed." },
  { principle: "Progressive Disclosure", desc: "Show simple defaults first, reveal advanced options on demand." },
  { principle: "Transparency", desc: "Developers should understand what the platform does on their behalf — no black boxes." },
];

const resources = [
  { label: "Humanitec IDP Reference Architecture", url: "https://humanitec.com/blog/what-is-an-internal-developer-platform" },
  { label: "Kratix - Framework for Platform Engineering", url: "https://kratix.io" },
  { label: "CNCF Platforms White Paper", url: "https://tag-app-delivery.cncf.io/whitepapers/platforms/" },
  { label: "Platform Engineering on Kubernetes (Book)", url: "https://www.manning.com/books/platform-engineering-on-kubernetes" },
];

export default function Day21() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-sm font-medium text-accent">Day 21 / 100</span>
        </div>
      </header>

      <article className="py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <span className="text-sm font-medium text-accent">Phase 3 · Internal Developer Platforms</span>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">Anatomy of an Internal Developer Platform</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              An Internal Developer Platform (IDP) is more than a portal — it's a layered system that abstracts infrastructure complexity and provides developers with self-service capabilities. Today we break down what an IDP actually looks like under the hood.
            </p>
          </div>

          <div className="space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Layers size={20} className="text-accent" /> The Four Layers of an IDP
              </h2>
              <div className="space-y-4">
                {idpLayers.map((l, i) => (
                  <div key={l.layer} className="p-4 rounded-xl bg-card border border-border">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="w-8 h-8 rounded-lg bg-accent/10 text-accent text-sm font-bold flex items-center justify-center">{i + 1}</span>
                      <h3 className="font-semibold text-foreground">{l.layer}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{l.desc}</p>
                    <p className="text-xs text-muted-foreground"><span className="font-medium text-foreground">Examples:</span> {l.examples}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">Abstraction Principles</h2>
              <p className="text-sm text-muted-foreground mb-4">
                The key challenge in building an IDP is choosing the right level of abstraction. Too much abstraction and developers lose control; too little and you haven't solved anything.
              </p>
              <div className="grid sm:grid-cols-2 gap-3">
                {abstractionPrinciples.map((p) => (
                  <div key={p.principle} className="p-4 rounded-xl bg-secondary/50 border border-border">
                    <h4 className="font-medium text-foreground text-sm mb-1">{p.principle}</h4>
                    <p className="text-xs text-muted-foreground">{p.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">IDP vs. PaaS vs. DIY</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-border rounded-lg overflow-hidden">
                  <thead className="bg-secondary/50">
                    <tr>
                      <th className="text-left p-3 font-medium text-foreground">Aspect</th>
                      <th className="text-left p-3 font-medium text-foreground">IDP</th>
                      <th className="text-left p-3 font-medium text-foreground">PaaS (e.g. Heroku)</th>
                      <th className="text-left p-3 font-medium text-foreground">DIY Scripts</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    <tr><td className="p-3 text-muted-foreground">Flexibility</td><td className="p-3 text-muted-foreground">High</td><td className="p-3 text-muted-foreground">Low</td><td className="p-3 text-muted-foreground">Unlimited</td></tr>
                    <tr><td className="p-3 text-muted-foreground">Maintenance</td><td className="p-3 text-muted-foreground">Medium</td><td className="p-3 text-muted-foreground">Low</td><td className="p-3 text-muted-foreground">Very High</td></tr>
                    <tr><td className="p-3 text-muted-foreground">Scalability</td><td className="p-3 text-muted-foreground">High</td><td className="p-3 text-muted-foreground">Limited</td><td className="p-3 text-muted-foreground">Varies</td></tr>
                    <tr><td className="p-3 text-muted-foreground">Customization</td><td className="p-3 text-muted-foreground">Full</td><td className="p-3 text-muted-foreground">Constrained</td><td className="p-3 text-muted-foreground">Full</td></tr>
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

            <DayExtra day={21} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Diagram the current state of your organization's developer tooling. Map each tool to one of the four IDP layers. Identify gaps — which layers are missing or underdeveloped?
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/20" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 20
            </Link>
            <Link to="/100-days/day/22" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 22 <ArrowRight size={16} />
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
