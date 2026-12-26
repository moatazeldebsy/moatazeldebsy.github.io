import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, Wrench, ExternalLink } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const keyConcepts = [
  { term: "Conway's Law", definition: "Organizations which design systems are constrained to produce designs which are copies of the communication structures of these organizations. — Melvin Conway, 1967" },
  { term: "Inverse Conway Maneuver", definition: "Deliberately restructuring your teams to match the architecture you want — not the one you have. Instead of letting org structure dictate design, you use desired design to drive org structure." },
  { term: "Cognitive Load", definition: "The amount of mental effort a team must expend to understand and work within the system. Conway's Law compounds cognitive load when team boundaries don't match system boundaries." },
  { term: "Team APIs", definition: "Explicit definitions of how teams interact — what they provide, what they consume, and how they communicate. These formalize the 'communication structures' Conway described." },
];

const examples = [
  { scenario: "Monolith with siloed teams", result: "Each team owns a layer (frontend, backend, DB), leading to tight coupling and slow cross-team coordination for every feature." },
  { scenario: "Microservices with a single team", result: "One team can't effectively own dozens of services — boundaries blur, ownership is unclear, and incidents become everyone's problem." },
  { scenario: "Inverse Conway applied", result: "Teams are restructured around business domains (orders, payments, inventory). Each team owns a bounded context end-to-end, enabling independent deployment." },
];

const steps = [
  { title: "Map your current architecture", desc: "Document how your systems are structured today — services, dependencies, data flows, and ownership." },
  { title: "Map your current team structure", desc: "Overlay team boundaries onto the architecture. Where do teams share ownership? Where are handoffs required?" },
  { title: "Define the target architecture", desc: "Design the system architecture you want — aligned to business domains with clear boundaries and minimal coupling." },
  { title: "Restructure teams to match", desc: "Reorganize teams so that each team owns a well-defined part of the target architecture. This is the Inverse Conway Maneuver." },
  { title: "Define Team APIs", desc: "Establish explicit interaction modes between teams — collaboration, X-as-a-Service, or facilitating (from Team Topologies)." },
];

const tools = [
  { name: "Team Topologies", desc: "The framework for organizing teams around flow, directly complementing the Inverse Conway Maneuver.", url: "https://teamtopologies.com" },
  { name: "Miro / FigJam", desc: "Visual collaboration tools for mapping team structures and system architectures side by side.", url: "https://miro.com" },
  { name: "Backstage", desc: "Developer portal that makes system ownership and team boundaries visible and discoverable.", url: "https://backstage.io" },
  { name: "DDD Crew Starter", desc: "Domain-Driven Design resources for identifying bounded contexts that align teams to domains.", url: "https://github.com/ddd-crew/welcome-to-ddd" },
];

const resources = [
  { label: "Conway's Law (Martin Fowler)", url: "https://martinfowler.com/bliki/ConwaysLaw.html" },
  { label: "How Do Committees Invent? — Original 1968 Paper", url: "https://www.melconway.com/Home/Committees_Paper.html" },
  { label: "Inverse Conway Maneuver (ThoughtWorks Radar)", url: "https://www.thoughtworks.com/radar/techniques/inverse-conway-maneuver" },
  { label: "Team Topologies (Book)", url: "https://teamtopologies.com" },
];

export default function Day4() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-xs text-muted-foreground">Day 4 of 100</span>
        </div>
      </header>

      <article className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Day 4 · Foundations
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            Conway's Law & the Inverse Conway Maneuver
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Learn why your org chart shapes your architecture — and how to flip that relationship to design better systems.
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">The Law You Can't Escape</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                In 1967, computer scientist Melvin Conway made an observation that has proven remarkably durable: <em>"Any organization that designs a system will produce a design whose structure is a copy of the organization's communication structure."</em>
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                This isn't just an observation — it's practically a law of physics in software engineering. If you have three teams building a compiler, you'll get a three-pass compiler. If your frontend and backend teams don't talk, your API will have gaps. The architecture always mirrors the org chart.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                For platform engineers, Conway's Law is both a warning and a tool. Understanding it means you can predict architectural problems by looking at team structure — and fix architectural problems by changing team structure.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Key Concepts</h2>
              <div className="grid gap-3">
                {keyConcepts.map((item) => (
                  <div key={item.term} className="p-4 rounded-xl bg-secondary/50 border border-border">
                    <h4 className="text-sm font-semibold text-foreground mb-1">{item.term}</h4>
                    <p className="text-sm text-muted-foreground">{item.definition}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Conway's Law in Practice</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Here's how Conway's Law manifests — and what happens when you apply the Inverse Conway Maneuver:
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-border rounded-lg overflow-hidden">
                  <thead>
                    <tr className="bg-secondary">
                      <th className="text-left p-3 font-semibold text-foreground">Scenario</th>
                      <th className="text-left p-3 font-semibold text-foreground">Result</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted-foreground">
                    {examples.map((e) => (
                      <tr key={e.scenario} className="border-t border-border">
                        <td className="p-3 font-medium text-foreground">{e.scenario}</td>
                        <td className="p-3">{e.result}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Applying the Inverse Conway Maneuver</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                The Inverse Conway Maneuver is a deliberate strategy: design your team structure to match the architecture you <em>want</em>, not the one you have. Here's how to do it:
              </p>
              <ol className="space-y-3 text-muted-foreground">
                {steps.map((step, i) => (
                  <li key={step.title} className="flex gap-3">
                    <span className="shrink-0 w-7 h-7 rounded-full bg-accent/10 text-accent font-bold text-xs flex items-center justify-center">{i + 1}</span>
                    <span><strong className="text-foreground">{step.title}</strong> — {step.desc}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Why This Matters for Platform Engineering</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Platform teams exist at the intersection of Conway's Law and organizational design. Consider:
              </p>
              <ul className="space-y-2">
                {[
                  "The platform team's boundaries define the boundary of the platform itself",
                  "If platform and product teams don't have clear interaction modes, the platform API will be inconsistent",
                  "A well-structured platform team with clear Team APIs produces a well-structured, discoverable platform",
                  "The Inverse Conway Maneuver is how you evolve from 'accidental platform' to 'intentional platform'",
                ].map((trait, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-accent/10 text-accent font-bold text-xs flex items-center justify-center mt-0.5">✓</span>
                    <span className="text-sm">{trait}</span>
                  </li>
                ))}
              </ul>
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

            <DayExtra day={4} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Draw two diagrams: one of your current team structure and one of your current system architecture. Overlay them and identify where team boundaries don't match system boundaries — those mismatches are your biggest sources of friction.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/3" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 3
            </Link>
            <Link to="/100-days/day/5" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 5 <ArrowRight size={16} />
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
