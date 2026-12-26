import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, Wrench, ExternalLink } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const disciplines = [
  {
    name: "DevOps",
    focus: "Culture & practices that unify development and operations to deliver software faster and more reliably.",
    scope: "Broad cultural movement — breaking silos between dev and ops through shared ownership, automation, and CI/CD.",
    keyPractices: "CI/CD, Infrastructure as Code, monitoring, incident response, blameless postmortems.",
    teamModel: "Often embedded within product teams or as a shared practice rather than a dedicated team.",
  },
  {
    name: "SRE (Site Reliability Engineering)",
    focus: "Applying software engineering principles to operations to build reliable, scalable systems.",
    scope: "Reliability-focused — error budgets, SLOs, toil reduction, and incident management.",
    keyPractices: "SLIs/SLOs/SLAs, error budgets, toil automation, capacity planning, chaos engineering.",
    teamModel: "Dedicated SRE team or embedded SREs within product teams, often with on-call responsibilities.",
  },
  {
    name: "Platform Engineering",
    focus: "Building and maintaining Internal Developer Platforms (IDPs) that provide self-service capabilities to development teams.",
    scope: "Developer experience-focused — golden paths, self-service infrastructure, and reducing cognitive load.",
    keyPractices: "Developer portals, service catalogs, golden paths, self-service provisioning, platform as a product.",
    teamModel: "Dedicated platform team providing capabilities as a product to stream-aligned teams.",
  },
];

const overlaps = [
  { area: "Automation", desc: "All three disciplines prioritize automating toil and manual processes." },
  { area: "Infrastructure as Code", desc: "Shared practice across DevOps, SRE, and Platform Engineering for managing infrastructure declaratively." },
  { area: "Observability", desc: "All need monitoring, logging, and tracing — but for different primary audiences." },
  { area: "CI/CD", desc: "DevOps pioneered it, SRE ensures it's reliable, Platform Engineering makes it self-service." },
  { area: "Cultural Change", desc: "All require shifting organizational culture — breaking silos, shared ownership, and continuous improvement." },
];

const whenToUse = [
  { discipline: "DevOps", when: "You need to break down silos between dev and ops, establish CI/CD practices, and build a culture of shared ownership." },
  { discipline: "SRE", when: "You need to improve system reliability, manage error budgets, reduce toil, and establish SLOs for critical services." },
  { discipline: "Platform Engineering", when: "You need to scale DevOps practices across many teams, reduce cognitive load, and provide self-service developer capabilities." },
];

const tools = [
  { name: "Google SRE Books (Free)", desc: "The definitive guide to Site Reliability Engineering practices, available free online from Google.", url: "https://sre.google/books/" },
  { name: "CNCF Platform White Paper", desc: "The Cloud Native Computing Foundation's definition and guidance on platform engineering.", url: "https://tag-app-delivery.cncf.io/whitepapers/platforms/" },
  { name: "DevOps Topologies", desc: "Patterns and anti-patterns for DevOps team structures and interactions.", url: "https://web.devopstopologies.com" },
  { name: "Platform Engineering on Kubernetes (Book)", desc: "Practical guide to building platforms on Kubernetes, bridging SRE and platform engineering.", url: "https://www.manning.com/books/platform-engineering-on-kubernetes" },
];

const resources = [
  { label: "Google SRE Book (Free Online)", url: "https://sre.google/sre-book/table-of-contents/" },
  { label: "The DevOps Handbook", url: "https://itrevolution.com/product/the-devops-handbook-second-edition/" },
  { label: "What Is Platform Engineering?", url: "https://platformengineering.org/blog/what-is-platform-engineering" },
  { label: "CNCF Platforms White Paper", url: "https://tag-app-delivery.cncf.io/whitepapers/platforms/" },
];

export default function Day8() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-xs text-muted-foreground">Day 8 of 100</span>
        </div>
      </header>

      <article className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Day 8 · Foundations
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            Platform Engineering vs. SRE vs. DevOps
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Three disciplines, lots of overlap, and endless confusion. Today we clarify the boundaries, intersections, and when to use each approach.
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">The Three Disciplines</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                DevOps, SRE, and Platform Engineering are complementary disciplines that evolved to solve different aspects of the same challenge: delivering reliable software at scale. Understanding their distinctions helps you staff the right teams and apply the right practices.
              </p>
              <div className="space-y-4">
                {disciplines.map((d) => (
                  <div key={d.name} className="p-4 rounded-xl bg-secondary/50 border border-border">
                    <h4 className="text-base font-semibold text-foreground mb-2">{d.name}</h4>
                    <div className="space-y-1.5 text-sm text-muted-foreground">
                      <p><strong className="text-foreground">Focus:</strong> {d.focus}</p>
                      <p><strong className="text-foreground">Scope:</strong> {d.scope}</p>
                      <p><strong className="text-foreground">Key Practices:</strong> {d.keyPractices}</p>
                      <p><strong className="text-foreground">Team Model:</strong> {d.teamModel}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Where They Overlap</h2>
              <div className="grid gap-3">
                {overlaps.map((o) => (
                  <div key={o.area} className="flex gap-3 p-3 rounded-xl bg-card border border-border">
                    <span className="shrink-0 w-8 h-8 rounded-full bg-accent/10 text-accent font-bold text-xs flex items-center justify-center mt-0.5">∩</span>
                    <div>
                      <h4 className="text-sm font-semibold text-foreground">{o.area}</h4>
                      <p className="text-sm text-muted-foreground">{o.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">When to Use Each</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-border rounded-lg overflow-hidden">
                  <thead>
                    <tr className="bg-secondary">
                      <th className="text-left p-3 font-semibold text-foreground">Discipline</th>
                      <th className="text-left p-3 font-semibold text-foreground">Best When…</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted-foreground">
                    {whenToUse.map((w) => (
                      <tr key={w.discipline} className="border-t border-border">
                        <td className="p-3 font-medium text-foreground">{w.discipline}</td>
                        <td className="p-3">{w.when}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">The Evolution Path</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Most organizations follow a natural progression:
              </p>
              <ol className="space-y-3 text-muted-foreground">
                {[
                  { title: "DevOps adoption", desc: "Break down silos, establish CI/CD, automate infrastructure." },
                  { title: "SRE practices", desc: "As systems grow, introduce SLOs, error budgets, and reliability engineering." },
                  { title: "Platform Engineering", desc: "As teams multiply, build self-service platforms to scale DevOps and SRE practices without scaling the team linearly." },
                ].map((step, i) => (
                  <li key={step.title} className="flex gap-3">
                    <span className="shrink-0 w-7 h-7 rounded-full bg-accent/10 text-accent font-bold text-xs flex items-center justify-center">{i + 1}</span>
                    <span><strong className="text-foreground">{step.title}</strong> — {step.desc}</span>
                  </li>
                ))}
              </ol>
              <p className="text-muted-foreground leading-relaxed mt-4">
                This isn't a strict sequence — organizations can adopt practices from all three simultaneously. The key is understanding which problems each discipline is best suited to solve.
              </p>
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

            <DayExtra day={8} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Map your organization's current practices to all three disciplines. Which DevOps practices are in place? Do you have SRE practices like SLOs and error budgets? Where could platform engineering fill the gaps? Create a simple Venn diagram showing the overlap.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/7" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 7
            </Link>
            <Link to="/100-days/day/9" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 9 <ArrowRight size={16} />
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
