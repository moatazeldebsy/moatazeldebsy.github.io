import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, Wrench, ExternalLink } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const doraMetrics = [
  { metric: "Deployment Frequency", what: "How often your team deploys to production.", elite: "On-demand (multiple times per day)", low: "Less than once per month" },
  { metric: "Lead Time for Changes", what: "Time from code commit to running in production.", elite: "Less than one day", low: "More than one month" },
  { metric: "Change Failure Rate", what: "Percentage of deployments that cause failures requiring remediation.", elite: "0–15%", low: "Above 30%" },
  { metric: "Failed Deployment Recovery Time", what: "How long it takes to recover from a deployment that fails and needs immediate action (formerly MTTR).", elite: "Less than one hour", low: "More than one week" },
  { metric: "Deployment Rework Rate", what: "Percentage of deployments that are unplanned and only happen to fix a production problem.", elite: "Low and falling", low: "Rising over time" },
];

const spaceDimensions = [
  { letter: "S", name: "Satisfaction & Well-being", desc: "How fulfilled developers feel with their work, tools, and team culture." },
  { letter: "P", name: "Performance", desc: "Outcomes of the development process — quality, reliability, and impact of code shipped." },
  { letter: "A", name: "Activity", desc: "Observable actions like commits, PRs, deployments — but only meaningful in context, never as standalone targets." },
  { letter: "C", name: "Communication & Collaboration", desc: "How effectively teams share knowledge, review code, and coordinate across boundaries." },
  { letter: "E", name: "Efficiency & Flow", desc: "Ability to make progress with minimal interruptions, delays, or unnecessary friction." },
];

const antiPatterns = [
  { pattern: "Measuring lines of code", why: "Incentivizes verbosity over clarity. More code often means more bugs and maintenance burden." },
  { pattern: "Tracking individual velocity", why: "Destroys collaboration. Developers game the system and avoid helping others." },
  { pattern: "Using metrics as targets", why: "Goodhart's Law: when a measure becomes a target, it ceases to be a good measure." },
  { pattern: "Ignoring qualitative data", why: "Numbers can't capture developer frustration, confusion, or delight. Surveys and interviews matter." },
];

const tools = [
  { name: "DORA Quick Check", desc: "Google's free tool to benchmark your team's software delivery performance against industry data.", url: "https://dora.dev/quickcheck/" },
  { name: "DX (Developer Experience)", desc: "Platform for measuring developer productivity using the SPACE framework with research-backed surveys.", url: "https://getdx.com" },
  { name: "LinearB", desc: "Engineering metrics and workflow automation platform that tracks DORA metrics from your Git data.", url: "https://linearb.io" },
  { name: "Sleuth", desc: "DORA metrics tracker that integrates with your CI/CD pipeline to measure deployment performance.", url: "https://www.sleuth.io" },
];

const resources = [
  { label: "DORA State of DevOps Report", url: "https://dora.dev" },
  { label: "The SPACE of Developer Productivity (ACM)", url: "https://queue.acm.org/detail.cfm?id=3454124" },
  { label: "Accelerate (Book by Forsgren, Humble, Kim)", url: "https://itrevolution.com/product/accelerate/" },
  { label: "DevEx: What Actually Drives Productivity (ACM)", url: "https://queue.acm.org/detail.cfm?id=3595878" },
];

export default function Day6() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-xs text-muted-foreground">Day 6 of 100</span>
        </div>
      </header>

      <article className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Day 6 · Foundations
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            Measuring Developer Productivity
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            You can't improve what you don't measure — but measuring the wrong things is worse than measuring nothing. Today we explore DORA, SPACE, and the art of meaningful developer productivity metrics.
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Why Measuring Matters</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Platform teams exist to make developers more productive. But how do you prove that? Without measurement, platform engineering becomes a cost center that's hard to justify. With the right metrics, you can demonstrate ROI, identify bottlenecks, and guide investment decisions.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                The key insight: developer productivity is multidimensional. No single metric captures it. That's why frameworks like DORA and SPACE exist — to give you a balanced, research-backed view of how your teams are performing.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">DORA Metrics</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The DORA (DevOps Research and Assessment) framework identifies five metrics that predict software delivery performance and organizational outcomes. The first version had four; deployment rework rate was added in 2024. The targets below are rough starting points, so use the DORA Quick Check for current industry benchmarks:
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-border rounded-lg overflow-hidden">
                  <thead>
                    <tr className="bg-secondary">
                      <th className="text-left p-3 font-semibold text-foreground">Metric</th>
                      <th className="text-left p-3 font-semibold text-foreground">What It Measures</th>
                      <th className="text-left p-3 font-semibold text-foreground">Good Target</th>
                      <th className="text-left p-3 font-semibold text-foreground">Warning Sign</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted-foreground">
                    {doraMetrics.map((m) => (
                      <tr key={m.metric} className="border-t border-border">
                        <td className="p-3 font-medium text-foreground">{m.metric}</td>
                        <td className="p-3">{m.what}</td>
                        <td className="p-3 text-accent">{m.elite}</td>
                        <td className="p-3">{m.low}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">The SPACE Framework</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                While DORA focuses on delivery performance, SPACE provides a holistic view of developer productivity across five dimensions. Use at least three dimensions to avoid a skewed picture:
              </p>
              <div className="space-y-3">
                {spaceDimensions.map((dim) => (
                  <div key={dim.letter} className="flex gap-3 p-4 rounded-xl bg-card border border-border">
                    <span className="shrink-0 w-10 h-10 rounded-lg bg-accent/10 text-accent font-bold text-lg flex items-center justify-center">{dim.letter}</span>
                    <div>
                      <h4 className="text-sm font-semibold text-foreground mb-1">{dim.name}</h4>
                      <p className="text-sm text-muted-foreground">{dim.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Measurement Anti-Patterns</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-border rounded-lg overflow-hidden">
                  <thead>
                    <tr className="bg-secondary">
                      <th className="text-left p-3 font-semibold text-foreground">Anti-Pattern</th>
                      <th className="text-left p-3 font-semibold text-foreground">Why It's Harmful</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted-foreground">
                    {antiPatterns.map((ap) => (
                      <tr key={ap.pattern} className="border-t border-border">
                        <td className="p-3 font-medium text-foreground">{ap.pattern}</td>
                        <td className="p-3">{ap.why}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <div className="flex items-center gap-2 mb-3">
                <Wrench size={18} className="text-accent" />
                <h2 className="text-xl font-semibold text-foreground">Tools & Resources to Explore</h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {tools.map((tool) => (
                  <a key={tool.name} href={tool.url} target="_blank" rel="noopener noreferrer" className="p-4 rounded-xl bg-card border border-border hover:border-accent/40 transition-colors group">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-semibold text-foreground">{tool.name}</h4>
                      <ExternalLink size={14} className="text-muted-foreground group-hover:text-accent transition-colors" />
                    </div>
                    <p className="text-xs text-muted-foreground">{tool.desc}</p>
                  </a>
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center gap-2 mb-3">
                <BookOpen size={18} className="text-accent" />
                <h2 className="text-xl font-semibold text-foreground">Recommended Reading</h2>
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

            <DayExtra day={6} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Run the DORA Quick Check for your team. Then pick one SPACE dimension that isn't covered by DORA (like Satisfaction or Efficiency) and design a simple survey question to measure it. Share both results with your team.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/5" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 5
            </Link>
            <Link to="/100-days/day/7" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 7 <ArrowRight size={16} />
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
