import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, Wrench, ExternalLink } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const teamTypes = [
  { term: "Stream-Aligned Team", definition: "A team aligned to a single flow of work — typically a product, service, or user journey. This is the primary team type; all other types exist to support stream-aligned teams." },
  { term: "Platform Team", definition: "A team that provides internal services, APIs, and tooling to reduce cognitive load on stream-aligned teams. They treat their platform as a product with internal customers." },
  { term: "Enabling Team", definition: "A team that helps other teams adopt new technologies or practices. They coach, don't build — their goal is to make themselves unnecessary over time." },
  { term: "Complicated Subsystem Team", definition: "A team responsible for a subsystem that requires deep specialist knowledge (e.g., ML models, video codecs). They reduce the cognitive load of this complexity on other teams." },
];

const interactionModes = [
  { name: "Collaboration", desc: "Two teams work closely together for a defined period. High communication overhead, but useful for discovery and innovation." },
  { name: "X-as-a-Service", desc: "One team provides a service with a clear API or interface. Minimal collaboration needed — the 'contract' is the boundary." },
  { name: "Facilitating", desc: "One team (usually Enabling) helps another team learn or adopt a new skill. Temporary by design." },
];

const platformTraits = [
  "Treats the platform as a product with a roadmap and backlog",
  "Conducts user research with internal developer teams",
  "Provides self-service capabilities with clear documentation",
  "Measures success through adoption rates and developer satisfaction",
  "Minimizes cognitive load rather than maximizing feature count",
  "Maintains thin, composable interfaces over monolithic solutions",
];

const tools = [
  { name: "Team Topologies Book", desc: "The definitive guide by Matthew Skelton & Manuel Pais.", url: "https://teamtopologies.com" },
  { name: "Backstage", desc: "Spotify's developer portal — a platform team's primary delivery vehicle.", url: "https://backstage.io" },
  { name: "Team API Template", desc: "A template for documenting how your team works and interacts.", url: "https://github.com/TeamTopologies/Team-API-template" },
  { name: "Platform Engineering Maturity Model", desc: "Assess where your platform team sits on the maturity spectrum.", url: "https://tag-app-delivery.cncf.io/whitepapers/platform-eng-maturity-model/" },
];

const resources = [
  { label: "Team Topologies (Official Site)", url: "https://teamtopologies.com" },
  { label: "What is Platform Engineering? (platformengineering.org)", url: "https://platformengineering.org/blog/what-is-platform-engineering" },
  { label: "How to Build an Internal Developer Platform (Humanitec)", url: "https://humanitec.com/blog/how-to-build-an-internal-developer-platform" },
  { label: "Conway's Law (Martin Fowler)", url: "https://martinfowler.com/bliki/ConwaysLaw.html" },
];

export default function Day3() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-xs text-muted-foreground">Day 3 of 100</span>
        </div>
      </header>

      <article className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Day 3 · Foundations
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            Team Topologies & Platform Teams
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Understand the four fundamental team types, how they interact, and why the platform team model is the backbone of successful platform engineering.
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Why Team Structure Matters</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Conway's Law tells us that organizations design systems that mirror their communication structures. If your teams are poorly organized, your architecture will reflect that chaos — no matter how talented your engineers are.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Team Topologies</strong>, created by Matthew Skelton and Manuel Pais, provides a practical framework for organizing teams to optimize for fast flow of change. It's become the de facto model for platform engineering organizations.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">The Four Team Types</h2>
              <div className="grid gap-3">
                {teamTypes.map((item) => (
                  <div key={item.term} className="p-4 rounded-xl bg-secondary/50 border border-border">
                    <h4 className="text-sm font-semibold text-foreground mb-1">{item.term}</h4>
                    <p className="text-sm text-muted-foreground">{item.definition}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Three Interaction Modes</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Teams don't exist in isolation — how they interact is just as important as how they're structured. Team Topologies defines three core interaction modes:
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-border rounded-lg overflow-hidden">
                  <thead>
                    <tr className="bg-secondary">
                      <th className="text-left p-3 font-semibold text-foreground">Mode</th>
                      <th className="text-left p-3 font-semibold text-foreground">Description</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted-foreground">
                    {interactionModes.map((d) => (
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
              <h2 className="text-xl font-semibold text-foreground mb-3">What Makes a Great Platform Team</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                A platform team's mission is to enable stream-aligned teams to deliver with autonomy. Here are the traits that distinguish great platform teams:
              </p>
              <ul className="space-y-2">
                {platformTraits.map((trait, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-accent/10 text-accent font-bold text-xs flex items-center justify-center mt-0.5">✓</span>
                    <span className="text-sm">{trait}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Common Anti-Patterns</h2>
              <ol className="space-y-3 text-muted-foreground">
                {[
                  { title: "The 'Ticket Ops' Platform Team", desc: "A platform team that operates like an ops team — fulfilling requests instead of building self-service products." },
                  { title: "Building for builders, not users", desc: "Designing the platform around what's technically elegant rather than what developers actually need." },
                  { title: "Too many team dependencies", desc: "If stream-aligned teams can't ship without coordinating with 3+ other teams, your topology needs work." },
                  { title: "Ignoring Conway's Law", desc: "Restructuring your architecture without restructuring your teams will fail — the old structure always wins." },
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

            <DayExtra day={3} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Map your current organization to the Team Topologies model. Identify which teams are stream-aligned, which act as platform teams, and where the interaction modes are unclear or creating bottlenecks.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/2" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 2
            </Link>
            <Link to="/100-days/day/4" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 4 <ArrowRight size={16} />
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
