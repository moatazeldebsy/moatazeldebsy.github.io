import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, Wrench, ExternalLink } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

export default function Day1() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link
            to="/100-days/platform"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Curriculum
          </Link>
          <span className="text-xs text-muted-foreground">Day 1 of 100</span>
        </div>
      </header>

      {/* Content */}
      <article className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          {/* Day badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Day 1 · Foundations
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            What is Platform Engineering?
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Understand the discipline of building and maintaining internal developer platforms to accelerate software delivery.
          </p>

          {/* Main content */}
          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Why Platform Engineering?</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Platform Engineering is the discipline of designing and building toolchains and workflows that enable self-service capabilities for software engineering organizations. It emerged as a response to the growing complexity of cloud-native architectures and the cognitive overload placed on developers.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Instead of expecting every developer to become an infrastructure expert, platform teams build curated, opinionated pathways — often called <strong className="text-foreground">golden paths</strong> — that abstract away complexity while maintaining flexibility.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                The result? Developers ship faster, with fewer errors, and spend more time on business logic rather than wrestling with infrastructure.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Platform Engineering vs. DevOps</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                A common misconception is that Platform Engineering replaces DevOps. In reality, it builds on DevOps principles and takes them further:
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-border rounded-lg overflow-hidden">
                  <thead>
                    <tr className="bg-secondary">
                      <th className="text-left p-3 font-semibold text-foreground">Aspect</th>
                      <th className="text-left p-3 font-semibold text-foreground">DevOps</th>
                      <th className="text-left p-3 font-semibold text-foreground">Platform Engineering</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted-foreground">
                    <tr className="border-t border-border">
                      <td className="p-3 font-medium text-foreground">Focus</td>
                      <td className="p-3">Culture & collaboration</td>
                      <td className="p-3">Self-service tooling & workflows</td>
                    </tr>
                    <tr className="border-t border-border">
                      <td className="p-3 font-medium text-foreground">Approach</td>
                      <td className="p-3">"You build it, you run it"</td>
                      <td className="p-3">"We build the platform, you build on it"</td>
                    </tr>
                    <tr className="border-t border-border">
                      <td className="p-3 font-medium text-foreground">Cognitive Load</td>
                      <td className="p-3">Can increase for devs</td>
                      <td className="p-3">Aims to reduce for devs</td>
                    </tr>
                    <tr className="border-t border-border">
                      <td className="p-3 font-medium text-foreground">Scaling</td>
                      <td className="p-3">Requires embedded SREs</td>
                      <td className="p-3">Scales via self-service</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">The Evolution of Platform Engineering</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Platform Engineering didn't appear overnight. It's the natural evolution of how organizations manage developer productivity:
              </p>
              <ol className="space-y-3 text-muted-foreground">
                <li className="flex gap-3">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-accent/10 text-accent font-bold text-xs flex items-center justify-center">1</span>
                  <span><strong className="text-foreground">Ops teams</strong> — Developers throw code "over the wall" to operations.</span>
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-accent/10 text-accent font-bold text-xs flex items-center justify-center">2</span>
                  <span><strong className="text-foreground">DevOps</strong> — Break down silos, shared responsibility for delivery.</span>
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-accent/10 text-accent font-bold text-xs flex items-center justify-center">3</span>
                  <span><strong className="text-foreground">SRE</strong> — Apply software engineering to operations problems.</span>
                </li>
                <li className="flex gap-3">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-accent/10 text-accent font-bold text-xs flex items-center justify-center">4</span>
                  <span><strong className="text-foreground">Platform Engineering</strong> — Build internal products that abstract infrastructure and enable self-service.</span>
                </li>
              </ol>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Key Concepts to Know</h2>
              <div className="grid gap-3">
                {[
                  { term: "Internal Developer Platform (IDP)", definition: "A layer of tools and services that abstracts infrastructure complexity and provides self-service capabilities to developers." },
                  { term: "Golden Paths", definition: "Opinionated, well-supported workflows that make it easy for developers to do the right thing by default." },
                  { term: "Cognitive Load", definition: "The mental effort required to perform tasks. Platform Engineering aims to reduce extraneous cognitive load on developers." },
                  { term: "Platform as a Product", definition: "Treating the internal platform like a product — with users, feedback loops, and iterative improvement." },
                ].map((item) => (
                  <div key={item.term} className="p-4 rounded-xl bg-secondary/50 border border-border">
                    <h4 className="text-sm font-semibold text-foreground mb-1">{item.term}</h4>
                    <p className="text-sm text-muted-foreground">{item.definition}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Tools Section */}
            <section>
              <div className="flex items-center gap-2 mb-3">
                <Wrench size={18} className="text-accent" />
                <h2 className="text-xl font-semibold text-foreground">Tools to Explore</h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                {[
                  { name: "Backstage", desc: "Spotify's open-source developer portal framework for building IDPs.", url: "https://backstage.io" },
                  { name: "Humanitec", desc: "Platform Orchestrator for building enterprise-grade IDPs.", url: "https://humanitec.com" },
                  { name: "Port", desc: "Internal developer portal with a focus on service catalogs and scorecards.", url: "https://www.port.io" },
                  { name: "Kratix", desc: "Framework for building platforms-as-a-product on Kubernetes.", url: "https://kratix.io" },
                ].map((tool) => (
                  <a
                    key={tool.name}
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-xl bg-card border border-border hover:border-accent/40 transition-colors group"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-semibold text-foreground">{tool.name}</h4>
                      <ExternalLink size={14} className="text-muted-foreground group-hover:text-accent transition-colors" />
                    </div>
                    <p className="text-xs text-muted-foreground">{tool.desc}</p>
                  </a>
                ))}
              </div>
            </section>

            {/* Resources */}
            <section>
              <div className="flex items-center gap-2 mb-3">
                <BookOpen size={18} className="text-accent" />
                <h2 className="text-xl font-semibold text-foreground">Recommended Resources</h2>
              </div>
              <ul className="space-y-2">
                {[
                  { label: "CNCF Platforms White Paper", url: "https://tag-app-delivery.cncf.io/whitepapers/platforms/" },
                  { label: "platformengineering.org", url: "https://platformengineering.org" },
                  { label: "The Platform Engineering Guide by Humanitec", url: "https://humanitec.com/platform-engineering" },
                  { label: "Team Topologies (Book)", url: "https://teamtopologies.com" },
                ].map((r) => (
                  <li key={r.url}>
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
                    >
                      <ExternalLink size={13} />
                      {r.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            <DayExtra day={1} />

            {/* Tip */}
            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Map the developer journey in your organization. Identify the top 3 friction points where developers lose the most time. These will become the foundation for your platform strategy in the days ahead.
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link
              to="/100-days/platform"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft size={16} />
              Curriculum
            </Link>
            <Link
              to="/100-days/day/2"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Day 2
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </article>

      {/* Footer */}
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
