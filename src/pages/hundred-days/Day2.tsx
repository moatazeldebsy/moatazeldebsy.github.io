import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, Wrench, ExternalLink } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const keyPrinciples = [
  { term: "Fast Feedback Loops", definition: "Developers should see the results of their work in seconds, not hours. This includes build times, test execution, deployment previews, and code review turnaround." },
  { term: "Minimal Cognitive Load", definition: "Reduce the number of things a developer needs to remember, configure, or understand to ship code. Abstract away incidental complexity." },
  { term: "Flow State Protection", definition: "Eliminate unnecessary interruptions, context switches, and toil that break a developer's concentration and creative momentum." },
  { term: "Self-Service by Default", definition: "Developers should be able to provision environments, deploy services, and access tools without filing tickets or waiting for approvals." },
];

const devExDimensions = [
  { name: "Speed", desc: "How fast can a developer go from idea to production? Measure build times, deploy frequency, and lead time for changes." },
  { name: "Effectiveness", desc: "Can developers accomplish what they need without friction? Track developer satisfaction, tool adoption rates, and time spent on toil." },
  { name: "Quality", desc: "Does the platform help developers ship reliable software? Monitor change failure rates, incident frequency, and test coverage." },
];

const tools = [
  { name: "DX (getdx.com)", desc: "Developer experience measurement platform with surveys and analytics.", url: "https://getdx.com" },
  { name: "Backstage", desc: "Spotify's open-source developer portal for improving discoverability and onboarding.", url: "https://backstage.io" },
  { name: "LinearB", desc: "Dev pipeline analytics for measuring workflow efficiency and bottlenecks.", url: "https://linearb.io" },
  { name: "Sleuth", desc: "DORA metrics tracker to quantify deployment frequency and lead time.", url: "https://sleuth.io" },
];

const resources = [
  { label: "DevEx: What Actually Drives Productivity (ACM Queue)", url: "https://dl.acm.org/doi/10.1145/3595878" },
  { label: "SPACE Framework Paper (ACM Queue)", url: "https://queue.acm.org/detail.cfm?id=3454124" },
  { label: "The Developer Experience Book", url: "https://dx.addy.ie/" },
];

export default function Day2() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-xs text-muted-foreground">Day 2 of 100</span>
        </div>
      </header>

      <article className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Day 2 · Foundations
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            The Developer Experience (DevEx) Manifesto
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Define the principles that make or break developer productivity, and learn how to measure and improve the experience your platform delivers.
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Why Developer Experience Matters</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Developer Experience (DevEx) is the sum of all interactions a developer has with the tools, processes, and systems they use to build software. A great DevEx doesn't just make developers happier — it directly impacts business outcomes.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Research from Google's DORA team and Microsoft's Developer Productivity group consistently shows that organizations with better developer experiences ship faster, with fewer bugs, and retain talent longer.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                As a platform engineer, <strong className="text-foreground">DevEx is your product's UX</strong>. Your internal developers are your users, and their satisfaction determines whether your platform succeeds or gets abandoned.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">The Four Pillars of Great DevEx</h2>
              <div className="grid gap-3">
                {keyPrinciples.map((item) => (
                  <div key={item.term} className="p-4 rounded-xl bg-secondary/50 border border-border">
                    <h4 className="text-sm font-semibold text-foreground mb-1">{item.term}</h4>
                    <p className="text-sm text-muted-foreground">{item.definition}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Measuring DevEx: The Three Dimensions</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                You can't improve what you don't measure. The DevEx framework proposed by Noda, Storey, and Forsgren identifies three core dimensions:
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-border rounded-lg overflow-hidden">
                  <thead>
                    <tr className="bg-secondary">
                      <th className="text-left p-3 font-semibold text-foreground">Dimension</th>
                      <th className="text-left p-3 font-semibold text-foreground">Description</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted-foreground">
                    {devExDimensions.map((d) => (
                      <tr key={d.name} className="border-t border-border">
                        <td className="p-3 font-medium text-foreground">{d.name}</td>
                        <td className="p-3">{d.desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Anti-Patterns to Avoid</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Watch out for these common DevEx killers in your organization:
              </p>
              <ol className="space-y-3 text-muted-foreground">
                {[
                  { title: "Ticket-driven ops", desc: "Requiring developers to file tickets for basic infrastructure tasks destroys velocity." },
                  { title: "Tool sprawl", desc: "Too many disconnected tools create confusion and context-switching overhead." },
                  { title: "Undocumented tribal knowledge", desc: "When only a few people know how things work, the whole team is blocked." },
                  { title: "Ignoring developer feedback", desc: "Building a platform without listening to your users guarantees low adoption." },
                ].map((item, i) => (
                  <li key={item.title} className="flex gap-3">
                    <span className="shrink-0 w-7 h-7 rounded-full bg-accent/10 text-accent font-bold text-xs flex items-center justify-center">{i + 1}</span>
                    <span><strong className="text-foreground">{item.title}</strong> — {item.desc}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <div className="flex items-center gap-2 mb-3">
                <Wrench size={18} className="text-accent" />
                <h2 className="text-xl font-semibold text-foreground">Tools to Explore</h2>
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
                <h2 className="text-xl font-semibold text-foreground">Recommended Resources</h2>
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

            <DayExtra day={2} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Write your own DevEx manifesto for your team. List 5 principles that define the ideal developer experience in your organization, then identify the biggest gap between that ideal and your current reality.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/1" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 1
            </Link>
            <Link to="/100-days/day/3" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 3 <ArrowRight size={16} />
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
