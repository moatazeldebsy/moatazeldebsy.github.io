import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, Wrench, ExternalLink } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const loadTypes = [
  { type: "Intrinsic Cognitive Load", desc: "The inherent complexity of the task itself — understanding business logic, algorithms, or domain rules. This is unavoidable and should be the primary focus of a developer's mental energy.", example: "Designing a pricing engine that handles discounts, taxes, and currency conversion." },
  { type: "Extraneous Cognitive Load", desc: "Unnecessary complexity imposed by tools, processes, or poor abstractions. This is what platform teams should relentlessly eliminate.", example: "Writing 200 lines of YAML to deploy a simple service, or navigating 5 different dashboards to debug an issue." },
  { type: "Germane Cognitive Load", desc: "The productive effort of learning and building mental models. Good platforms make this easier through documentation, examples, and golden paths.", example: "Learning how the CI/CD pipeline works by following a well-documented golden path." },
];

const frictionSources = [
  { area: "Environment Setup", examples: "Slow onboarding, missing docs, works-on-my-machine issues, inconsistent local dev environments." },
  { area: "Build & Deploy", examples: "Slow CI pipelines, flaky tests, manual deployment steps, unclear rollback procedures." },
  { area: "Debugging & Observability", examples: "Scattered logs, no tracing, unclear ownership, too many dashboards, alert fatigue." },
  { area: "Dependencies & APIs", examples: "Breaking changes, undocumented APIs, dependency hell, unclear service ownership." },
  { area: "Processes & Approvals", examples: "Excessive code review wait times, manual change approvals, ticket-driven workflows for routine tasks." },
];

const frictionLogSteps = [
  { step: "Shadow a developer", desc: "Spend a full day watching a developer work. Note every moment they pause, context-switch, or express frustration." },
  { step: "Record everything", desc: "Log each friction point with: what happened, how long it took, and the emotional impact (annoying vs. blocking)." },
  { step: "Categorize", desc: "Group friction points by type: tooling, process, knowledge gap, or environment issue." },
  { step: "Prioritize", desc: "Rank by frequency × impact. Focus on items that affect many developers and consume significant time." },
  { step: "Act on the top 3", desc: "Pick the three highest-impact friction points and create platform team work items to address them." },
];

const tools = [
  { name: "Codespaces / Coder", desc: "Cloud-based dev environments that eliminate 'works on my machine' friction and slash onboarding time.", url: "https://github.com/features/codespaces" },
  { name: "Backstage Software Templates", desc: "Golden paths that reduce cognitive load by providing pre-configured, best-practice project scaffolds.", url: "https://backstage.io/docs/features/software-templates/" },
  { name: "DevContainers", desc: "Standardized development containers that ensure consistent environments across the team.", url: "https://containers.dev" },
  { name: "Nix", desc: "Reproducible development environments that guarantee identical setups across machines.", url: "https://nixos.org" },
];

const resources = [
  { label: "Cognitive Load Theory in Software Development (Team Topologies)", url: "https://teamtopologies.com/key-concepts" },
  { label: "The SPACE of Developer Productivity", url: "https://queue.acm.org/detail.cfm?id=3454124" },
  { label: "How to Create a Developer Friction Log", url: "https://developerrelations.com/developer-experience/an-introduction-to-friction-logging" },
  { label: "Team Topologies: Key Concepts", url: "https://teamtopologies.com/key-concepts" },
];

export default function Day7() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-xs text-muted-foreground">Day 7 of 100</span>
        </div>
      </header>

      <article className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Day 7 · Foundations
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            Cognitive Load & Developer Friction
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Every unnecessary step, unclear error message, and confusing tool adds cognitive load. Today we learn to identify and systematically eliminate developer friction.
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Understanding Cognitive Load</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Cognitive Load Theory, originally from educational psychology, explains why developers struggle when systems are too complex. Every developer has a finite amount of mental energy. When too much of it is spent on extraneous complexity — fighting tools, deciphering configs, navigating processes — there's less left for the actual work of solving problems and writing good code.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Platform engineering's core mission is to shift the cognitive load balance: minimize extraneous load, support germane load, and let developers focus their intrinsic load on what matters — delivering value.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Three Types of Cognitive Load</h2>
              <div className="space-y-3">
                {loadTypes.map((lt) => (
                  <div key={lt.type} className="p-4 rounded-xl bg-secondary/50 border border-border">
                    <h4 className="text-sm font-semibold text-foreground mb-1">{lt.type}</h4>
                    <p className="text-sm text-muted-foreground mb-2">{lt.desc}</p>
                    <p className="text-xs text-muted-foreground italic">Example: {lt.example}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Common Sources of Developer Friction</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-border rounded-lg overflow-hidden">
                  <thead>
                    <tr className="bg-secondary">
                      <th className="text-left p-3 font-semibold text-foreground">Area</th>
                      <th className="text-left p-3 font-semibold text-foreground">Common Friction Points</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted-foreground">
                    {frictionSources.map((f) => (
                      <tr key={f.area} className="border-t border-border">
                        <td className="p-3 font-medium text-foreground whitespace-nowrap">{f.area}</td>
                        <td className="p-3">{f.examples}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">How to Create a Friction Log</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                A friction log is one of the most powerful tools in a platform engineer's toolkit. It's a structured record of every obstacle a developer encounters during a task:
              </p>
              <ol className="space-y-3 text-muted-foreground">
                {frictionLogSteps.map((s, i) => (
                  <li key={s.step} className="flex gap-3">
                    <span className="shrink-0 w-7 h-7 rounded-full bg-accent/10 text-accent font-bold text-xs flex items-center justify-center">{i + 1}</span>
                    <span><strong className="text-foreground">{s.step}</strong> — {s.desc}</span>
                  </li>
                ))}
              </ol>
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

            <DayExtra day={7} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Create a friction log: shadow a new developer (or replay your own onboarding experience) and document every friction point. Categorize each as intrinsic, extraneous, or germane cognitive load. Share the top 5 extraneous items with your platform team.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/6" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 6
            </Link>
            <Link to="/100-days/day/8" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 8 <ArrowRight size={16} />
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
