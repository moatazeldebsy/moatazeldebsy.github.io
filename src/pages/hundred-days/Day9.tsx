import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, Wrench, ExternalLink } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const hiringProfiles = [
  { role: "Platform Engineer", skills: "Infrastructure as Code, Kubernetes, CI/CD, API design, developer tooling. Strong empathy for developer experience.", seniority: "Mid to Senior" },
  { role: "Platform Product Manager", skills: "User research, roadmap planning, stakeholder management, metrics-driven decision making. Treats the platform as a product.", seniority: "Mid to Senior" },
  { role: "Developer Advocate (Internal)", skills: "Documentation, onboarding, training, feedback collection. Bridge between platform team and developer users.", seniority: "Any level" },
  { role: "Platform SRE", skills: "Reliability engineering, SLOs, incident management, observability. Ensures the platform itself is reliable.", seniority: "Senior" },
];

const charterSections = [
  { section: "Mission", desc: "A clear statement of why the platform team exists and what outcomes it drives." },
  { section: "Scope", desc: "What's in-scope and out-of-scope for the team. Be explicit about boundaries." },
  { section: "Users", desc: "Who the platform serves — specific developer personas and their needs." },
  { section: "Success Metrics", desc: "How you'll measure impact — adoption rate, developer satisfaction, deployment frequency, onboarding time." },
  { section: "Interaction Model", desc: "How product teams engage with the platform team — X-as-a-Service, collaboration, or facilitating (from Team Topologies)." },
  { section: "Principles", desc: "Guiding beliefs — e.g., 'self-service by default', 'golden paths not golden cages', 'treat developers as customers'." },
];

const stakeholderTips = [
  { stakeholder: "Engineering Leadership", approach: "Connect platform investment to delivery speed, reliability improvements, and developer retention. Speak in DORA metrics." },
  { stakeholder: "Product Teams", approach: "Show how the platform reduces their toil and lets them focus on features. Involve them in roadmap prioritization." },
  { stakeholder: "Executives / C-Suite", approach: "Frame platform engineering as a force multiplier: every platform improvement benefits every product team simultaneously." },
  { stakeholder: "Security & Compliance", approach: "Position the platform as a way to enforce guardrails by default — security paved into golden paths, not bolted on after." },
];

const antiPatterns = [
  { pattern: "Building without a charter", fix: "Without a charter, scope creeps, priorities shift, and the team becomes a 'ticket team' for everyone's requests." },
  { pattern: "Hiring only infrastructure engineers", fix: "Platform teams need product thinking, UX sensitivity, and documentation skills — not just Kubernetes expertise." },
  { pattern: "No dedicated product ownership", fix: "Without someone focused on user needs and roadmap, the platform becomes tech-driven instead of user-driven." },
  { pattern: "Isolated from users", fix: "Platform teams that don't regularly talk to developers build the wrong things. Embed feedback loops from day one." },
];

const tools = [
  { name: "Team Topologies", desc: "Framework for defining team types and interaction modes — essential for positioning your platform team.", url: "https://teamtopologies.com" },
  { name: "Notion / Confluence", desc: "Document your team charter, roadmap, and ADRs in a collaborative, searchable knowledge base.", url: "https://www.notion.com" },
  { name: "Backstage", desc: "Open-source developer portal that your platform team can build and maintain as its core product.", url: "https://backstage.io" },
  { name: "Lenny's Newsletter", desc: "Product management insights that translate well to platform-as-a-product thinking.", url: "https://www.lennysnewsletter.com" },
];

const resources = [
  { label: "CNCF Platform Engineering Maturity Model", url: "https://tag-app-delivery.cncf.io/whitepapers/platform-eng-maturity-model/" },
  { label: "Team Topologies (Book)", url: "https://teamtopologies.com" },
  { label: "The Staff Engineer's Path (Book)", url: "https://www.oreilly.com/library/view/the-staff-engineers/9781098118723/" },
  { label: "Mind the Platform Execution Gap (martinfowler.com)", url: "https://martinfowler.com/articles/platform-prerequisites.html" },
];

export default function Day9() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-xs text-muted-foreground">Day 9 of 100</span>
        </div>
      </header>

      <article className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Day 9 · Foundations
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            Building a Platform Team
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            A platform is only as good as the team behind it. Today we cover how to staff, structure, charter, and position a platform engineering team for success.
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Start with the Charter</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Before hiring anyone, write a team charter. This document defines why the team exists, what it owns, and how it operates. Without one, platform teams drift into being an on-demand infrastructure support desk — reactive instead of product-driven.
              </p>
              <div className="grid gap-3">
                {charterSections.map((c) => (
                  <div key={c.section} className="p-4 rounded-xl bg-secondary/50 border border-border">
                    <h4 className="text-sm font-semibold text-foreground mb-1">{c.section}</h4>
                    <p className="text-sm text-muted-foreground">{c.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Key Hiring Profiles</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                A well-rounded platform team needs more than just infrastructure engineers. Consider these profiles:
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-border rounded-lg overflow-hidden">
                  <thead>
                    <tr className="bg-secondary">
                      <th className="text-left p-3 font-semibold text-foreground">Role</th>
                      <th className="text-left p-3 font-semibold text-foreground">Key Skills</th>
                      <th className="text-left p-3 font-semibold text-foreground">Level</th>
                    </tr>
                  </thead>
                  <tbody className="text-muted-foreground">
                    {hiringProfiles.map((h) => (
                      <tr key={h.role} className="border-t border-border">
                        <td className="p-3 font-medium text-foreground whitespace-nowrap">{h.role}</td>
                        <td className="p-3">{h.skills}</td>
                        <td className="p-3 whitespace-nowrap">{h.seniority}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Stakeholder Alignment</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Platform teams serve multiple stakeholders. Tailoring your message to each group is critical for buy-in and sustained investment:
              </p>
              <div className="space-y-3">
                {stakeholderTips.map((s) => (
                  <div key={s.stakeholder} className="p-4 rounded-xl bg-card border border-border">
                    <h4 className="text-sm font-semibold text-foreground mb-1">{s.stakeholder}</h4>
                    <p className="text-sm text-muted-foreground">{s.approach}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Anti-Patterns to Avoid</h2>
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

            <DayExtra day={9} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Draft a one-page team charter for your platform team (real or hypothetical). Include: mission, scope boundaries, target users, top 3 success metrics, and your team's interaction model with product teams. Share it with a colleague for feedback.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/8" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 8
            </Link>
            <Link to="/100-days/day/10" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 10 <ArrowRight size={16} />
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
