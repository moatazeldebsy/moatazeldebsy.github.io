import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, ExternalLink, Server } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const environmentTypes = [
  { type: "Local Development", purpose: "Fast iteration on individual developer machines", challenges: "Parity with prod, dependency management, resource constraints" },
  { type: "Preview / Ephemeral", purpose: "Per-PR environments for testing and review", challenges: "Cost management, cleanup, data seeding" },
  { type: "Staging / QA", purpose: "Shared environment for integration testing and pre-release validation", challenges: "Environment drift, data management, contention between teams" },
  { type: "Production", purpose: "Live environment serving real users", challenges: "Reliability, security, change management, rollback procedures" },
];

const parityStrategies = [
  { strategy: "Infrastructure as Code", desc: "Use the same IaC modules for all environments with environment-specific variables." },
  { strategy: "Containerization", desc: "Same Docker images across all environments — only config changes." },
  { strategy: "GitOps", desc: "Environment state tracked in Git. Promote by merging between branches or folders." },
  { strategy: "Config Injection", desc: "Externalize all environment-specific config. No hardcoded values." },
];

const previewEnvBenefits = [
  "Every PR gets its own isolated environment automatically",
  "Reviewers can test changes without pulling code locally",
  "QA can run automated tests against realistic environments",
  "Environments are destroyed when PRs are merged or closed",
  "Dramatically reduces 'works on my machine' issues",
];

const resources = [
  { label: "Argo CD - GitOps for Kubernetes", url: "https://argo-cd.readthedocs.io/en/stable/" },
  { label: "Kubernetes Namespaces Best Practices", url: "https://kubernetes.io/docs/concepts/overview/working-with-objects/namespaces/" },
  { label: "Vercel Preview Deployments", url: "https://vercel.com/docs/deployments/environments" },
];

export default function Day25() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-sm font-medium text-accent">Day 25 / 100</span>
        </div>
      </header>

      <article className="py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <span className="text-sm font-medium text-accent">Phase 3 · Internal Developer Platforms</span>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">Environment Management</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Managing environments consistently is one of the hardest parts of platform engineering. Today we explore strategies for keeping dev, staging, and production environments in sync while enabling fast iteration.
            </p>
          </div>

          <div className="space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Server size={20} className="text-accent" /> Environment Types
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-border rounded-lg overflow-hidden">
                  <thead className="bg-secondary/50">
                    <tr>
                      <th className="text-left p-3 font-medium text-foreground">Type</th>
                      <th className="text-left p-3 font-medium text-foreground">Purpose</th>
                      <th className="text-left p-3 font-medium text-foreground">Challenges</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {environmentTypes.map((e) => (
                      <tr key={e.type}>
                        <td className="p-3 font-medium text-foreground">{e.type}</td>
                        <td className="p-3 text-muted-foreground">{e.purpose}</td>
                        <td className="p-3 text-muted-foreground">{e.challenges}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">Environment Parity Strategies</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {parityStrategies.map((s) => (
                  <div key={s.strategy} className="p-4 rounded-xl bg-card border border-border">
                    <h4 className="font-medium text-foreground text-sm mb-1">{s.strategy}</h4>
                    <p className="text-xs text-muted-foreground">{s.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Preview Environments</h2>
              <p className="text-sm text-muted-foreground mb-3">
                Preview (or ephemeral) environments are a game-changer for developer productivity. They provide isolated, temporary environments for every pull request.
              </p>
              <ul className="space-y-2">
                {previewEnvBenefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-accent mt-1">•</span> {b}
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

            <DayExtra day={25} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Document the differences between your dev and production environments. Create a checklist of parity gaps and prioritize which ones to close first. Bonus: set up a preview environment for one service.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/24" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 24
            </Link>
            <Link to="/100-days/day/26" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 26 <ArrowRight size={16} />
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
