import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, Wrench, ExternalLink } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const visionComponents = [
  { term: "Platform Mission Statement", definition: "A concise statement of why your platform exists, who it serves, and what outcomes it enables. This becomes the north star for every decision the platform team makes." },
  { term: "Target Personas", definition: "Detailed profiles of your platform's users — backend developers, frontend engineers, data scientists, QA teams. Each persona has different needs, skill levels, and pain points." },
  { term: "Value Proposition", definition: "What developers gain by using your platform instead of building their own solutions. Think: faster onboarding, consistent security, reduced cognitive load, and self-service capabilities." },
  { term: "Success Metrics", definition: "Measurable indicators that tell you if the platform is delivering on its promise — developer satisfaction scores, onboarding time, deployment frequency, and adoption rates." },
];

const strategyPillars = [
  { title: "Start with Developer Pain", desc: "Survey developers, run friction logs, and analyze support tickets. Your strategy should solve real problems, not hypothetical ones.", icon: "🔍" },
  { title: "Define Your Platform Scope", desc: "Decide what's in and out of scope. A platform that tries to do everything does nothing well. Focus on the highest-leverage capabilities first.", icon: "🎯" },
  { title: "Build Incrementally", desc: "Ship the Thinnest Viable Platform first, gather feedback, then iterate. Avoid big-bang launches that risk low adoption.", icon: "🧱" },
  { title: "Treat It Like a Product", desc: "Maintain a roadmap, gather user feedback, track adoption metrics, and communicate releases. Your developers are your customers.", icon: "📦" },
  { title: "Align with Business Goals", desc: "Connect platform investments to business outcomes: faster time-to-market, improved reliability, reduced operational costs, better compliance.", icon: "📈" },
];

const antiPatterns = [
  { pattern: "Build It and They Will Come", fix: "Validate demand before building. Interview developers, prototype, and measure adoption from day one." },
  { pattern: "Boil the Ocean", fix: "Resist the urge to build the perfect platform upfront. Start narrow, prove value, then expand scope." },
  { pattern: "Tech-Driven Instead of User-Driven", fix: "Don't pick tools first and problems second. Start from developer pain points and let those drive technology choices." },
  { pattern: "No Executive Sponsorship", fix: "Platform engineering requires investment. Secure leadership buy-in by connecting platform outcomes to business metrics." },
  { pattern: "Ignoring the Existing Landscape", fix: "Audit what developers already use. Build on what works, replace what doesn't, and avoid disrupting workflows unnecessarily." },
];

const tools = [
  { name: "Miro / FigJam", desc: "Visual collaboration tools for mapping developer journeys, stakeholder workshops, and strategy canvases.", url: "https://miro.com" },
  { name: "Notion", desc: "Document your platform vision, roadmap, and team charter in a collaborative knowledge base.", url: "https://www.notion.com" },
  { name: "Backstage", desc: "Spotify's open-source developer portal — a reference implementation of what an IDP can look like.", url: "https://backstage.io" },
  { name: "Platform Engineering Maturity Model", desc: "Assess where your organization stands and plan your next steps.", url: "https://tag-app-delivery.cncf.io/whitepapers/platform-eng-maturity-model/" },
];

const resources = [
  { label: "CNCF Platform White Paper", url: "https://tag-app-delivery.cncf.io/whitepapers/platforms/" },
  { label: "What is an Internal Developer Platform? (Humanitec)", url: "https://humanitec.com/blog/what-is-an-internal-developer-platform" },
  { label: "Platform as a Product (Thoughtworks)", url: "https://www.thoughtworks.com/radar/techniques/platform-engineering-product-teams" },
  { label: "Team Topologies (Book)", url: "https://teamtopologies.com" },
];

export default function Day5() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-xs text-muted-foreground">Day 5 of 100</span>
        </div>
      </header>

      <article className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Day 5 · Foundations
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            Defining Your IDP Vision & Strategy
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Before writing a single line of platform code, you need a clear vision of what you're building and why. Today we define the strategic foundation for your Internal Developer Platform.
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Why Vision Matters</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Most platform engineering efforts fail not because of bad technology, but because of unclear purpose. Without a well-defined vision, platform teams oscillate between building what's exciting and what's requested — neither of which guarantees impact.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                A strong IDP vision answers three questions: <strong>Who are we building for?</strong> <strong>What problems are we solving?</strong> <strong>How will we know we've succeeded?</strong> Getting these right gives your team focus, earns stakeholder trust, and provides a framework for saying "no" to distractions.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Components of an IDP Vision</h2>
              <div className="grid gap-3">
                {visionComponents.map((item) => (
                  <div key={item.term} className="p-4 rounded-xl bg-secondary/50 border border-border">
                    <h4 className="text-sm font-semibold text-foreground mb-1">{item.term}</h4>
                    <p className="text-sm text-muted-foreground">{item.definition}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Five Pillars of Platform Strategy</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                A vision without a strategy is a dream. These five pillars turn your IDP vision into an actionable plan:
              </p>
              <div className="space-y-3">
                {strategyPillars.map((pillar, i) => (
                  <div key={pillar.title} className="flex gap-3 p-4 rounded-xl bg-card border border-border">
                    <span className="shrink-0 w-10 h-10 rounded-lg bg-accent/10 text-lg flex items-center justify-center">{pillar.icon}</span>
                    <div>
                      <h4 className="text-sm font-semibold text-foreground mb-1">{pillar.title}</h4>
                      <p className="text-sm text-muted-foreground">{pillar.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Anti-Patterns to Avoid</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                These common mistakes derail platform initiatives. Recognize them early and course-correct:
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-border rounded-lg overflow-hidden">
                  <thead>
                    <tr className="bg-secondary">
                      <th className="text-left p-3 font-semibold text-foreground">Anti-Pattern</th>
                      <th className="text-left p-3 font-semibold text-foreground">How to Fix It</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted-foreground">
                    {antiPatterns.map((ap) => (
                      <tr key={ap.pattern} className="border-t border-border">
                        <td className="p-3 font-medium text-foreground">{ap.pattern}</td>
                        <td className="p-3">{ap.fix}</td>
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

            <DayExtra day={5} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Write a one-page IDP vision document for your organization. Include: a mission statement (2-3 sentences), your top 3 developer personas, the 3 biggest pain points you'll address first, and 3 success metrics you'll track. Share it with your team for feedback.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/4" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 4
            </Link>
            <Link to="/100-days/day/6" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 6 <ArrowRight size={16} />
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
