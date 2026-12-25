import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, Wrench, ExternalLink } from "lucide-react";

const portFeatures = [
  { title: "Blueprints", desc: "Define your data model visually — services, environments, clusters, packages. Map relationships between entities without writing code." },
  { title: "Self-Service Actions", desc: "Create no-code workflows that developers trigger from the portal — scaffold a service, provision a database, request access, rollback a deployment." },
  { title: "Scorecards", desc: "Define and track engineering standards — production readiness, security compliance, documentation coverage. Gamify best practices." },
  { title: "Automations", desc: "Trigger workflows based on events — auto-notify owners when a scorecard drops, auto-create Jira tickets for compliance gaps." },
];

const backstageVsPort = [
  { dimension: "Setup Complexity", backstage: "High — requires Node.js development, plugin configuration, hosting", port: "Low — SaaS, visual configuration, no code needed" },
  { dimension: "Customization", backstage: "Unlimited — full React customization, custom plugins", port: "Moderate — configurable blueprints and actions, less UI flexibility" },
  { dimension: "Hosting", backstage: "Self-hosted (or Roadie for managed)", port: "Fully managed SaaS" },
  { dimension: "Cost", backstage: "Free (open-source) + hosting/maintenance costs", port: "Free tier available, paid plans for scale" },
  { dimension: "Best For", backstage: "Teams wanting full control and deep customization", port: "Teams wanting quick time-to-value with minimal engineering" },
];

const otherPortals = [
  { name: "Cortex", desc: "Service catalog with strong scorecards and operational maturity tracking.", url: "https://cortex.io" },
  { name: "OpsLevel", desc: "Service ownership and maturity platform with catalog and self-service.", url: "https://opslevel.com" },
  { name: "Compass (Atlassian)", desc: "Developer experience platform integrated with Jira, Bitbucket, and the Atlassian ecosystem.", url: "https://www.atlassian.com/software/compass" },
  { name: "Rely.io", desc: "Internal developer portal with a focus on software catalog and engineering intelligence.", url: "https://www.rely.io" },
];

const resources = [
  { label: "Port.io", url: "https://getport.io" },
  { label: "Port Documentation", url: "https://docs.getport.io" },
  { label: "Portal Tools Comparison", url: "https://internaldeveloperplatform.org/developer-portals/" },
];

export default function Day17() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-xs text-muted-foreground">Day 17 of 100</span>
        </div>
      </header>

      <article className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Day 17 · Developer Portals & Catalogs
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            Port.io & No-Code Portals
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Not every team has the engineering bandwidth to build and maintain a custom Backstage instance. Port.io offers a no-code approach to internal developer portals with powerful blueprints, self-service actions, and scorecards out of the box.
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Key Port Features</h2>
              <div className="grid gap-3">
                {portFeatures.map((f) => (
                  <div key={f.title} className="p-4 rounded-xl bg-secondary/50 border border-border">
                    <h4 className="text-sm font-semibold text-foreground mb-1">{f.title}</h4>
                    <p className="text-sm text-muted-foreground">{f.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Backstage vs. Port</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-2 pr-4 text-foreground font-semibold">Dimension</th>
                      <th className="text-left py-2 pr-4 text-foreground font-semibold">Backstage</th>
                      <th className="text-left py-2 text-foreground font-semibold">Port</th>
                    </tr>
                  </thead>
                  <tbody>
                    {backstageVsPort.map((r) => (
                      <tr key={r.dimension} className="border-b border-border/50">
                        <td className="py-2 pr-4 font-medium text-foreground">{r.dimension}</td>
                        <td className="py-2 pr-4 text-muted-foreground">{r.backstage}</td>
                        <td className="py-2 text-muted-foreground">{r.port}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <div className="flex items-center gap-2 mb-3">
                <Wrench size={18} className="text-accent" />
                <h2 className="text-xl font-semibold text-foreground">Other Portal Tools</h2>
              </div>
              <div className="grid gap-3">
                {otherPortals.map((t) => (
                  <div key={t.name} className="p-4 rounded-xl bg-card border border-border">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-semibold text-foreground">{t.name}</h4>
                      <a href={t.url} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline"><ExternalLink size={13} /></a>
                    </div>
                    <p className="text-sm text-muted-foreground">{t.desc}</p>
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

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Sign up for Port's free tier and create a blueprint for your services. Define 3 self-service actions that would save your developers time. Compare the setup experience with Backstage — which approach fits your team's resources and timeline better?
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/16" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 16
            </Link>
            <Link to="/100-days/day/18" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 18 <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </article>

      <footer className="py-8 px-4 sm:px-6 border-t border-border">
        <div className="max-w-3xl mx-auto text-center">
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            ← Back to moataz.dev
          </Link>
        </div>
      </footer>
    </div>
  );
}
