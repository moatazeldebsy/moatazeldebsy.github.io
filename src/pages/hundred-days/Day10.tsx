import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, ExternalLink, CheckCircle } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const phaseRecap = [
  { day: 1, title: "What is Platform Engineering?", takeaway: "Platform Engineering is the discipline of building Internal Developer Platforms to reduce cognitive load and accelerate delivery." },
  { day: 2, title: "The DevEx Manifesto", takeaway: "Developer Experience is measurable and improvable — focus on fast feedback, flow state, and reducing friction." },
  { day: 3, title: "Team Topologies & Platform Teams", takeaway: "Four team types and three interaction modes. Platform teams provide X-as-a-Service to stream-aligned teams." },
  { day: 4, title: "Conway's Law & Inverse Conway", takeaway: "Your architecture mirrors your org structure. Use the Inverse Conway Maneuver to design teams around the architecture you want." },
  { day: 5, title: "Defining Your IDP Vision & Strategy", takeaway: "Start with a clear vision: who you serve, what problems you solve, and how you'll measure success." },
  { day: 6, title: "Measuring Developer Productivity", takeaway: "Use DORA for delivery performance and SPACE for holistic productivity. Avoid vanity metrics." },
  { day: 7, title: "Cognitive Load & Developer Friction", takeaway: "Eliminate extraneous cognitive load through friction logs, golden paths, and standardized environments." },
  { day: 8, title: "Platform Engineering vs. SRE vs. DevOps", takeaway: "Three complementary disciplines: DevOps (culture), SRE (reliability), Platform Engineering (self-service at scale)." },
  { day: 9, title: "Building a Platform Team", takeaway: "Write a charter first. Hire for product thinking, not just infrastructure skills. Align stakeholders early." },
];

const maturityLevels = [
  { level: "Level 1 — Provisional", desc: "Ad-hoc scripts, tribal knowledge, manual processes. No formal platform team.", indicators: "Shared scripts in Slack, wiki pages, hero engineers who know how things work." },
  { level: "Level 2 — Operationalized", desc: "Some standardization, basic CI/CD, initial documentation. A small team starts owning platform concerns.", indicators: "Standardized CI pipelines, basic IaC, some self-service capabilities, a backlog of platform work." },
  { level: "Level 3 — Scalable", desc: "Self-service capabilities, developer portal, golden paths. Platform team operates as a product team.", indicators: "Developer portal, service catalog, self-service provisioning, regular user feedback, DORA metrics tracked." },
  { level: "Level 4 — Optimizing", desc: "Data-driven optimization, continuous improvement, platform as a competitive advantage.", indicators: "A/B testing platform features, advanced analytics, platform SLOs, cross-org adoption, measurable business impact." },
];

const reflectionQuestions = [
  "Can developers in your org deploy to production without filing a ticket?",
  "Do you know your team's DORA metrics? Are they improving?",
  "Is there a documented golden path for creating a new service?",
  "Do developers know who owns each service and where to find its docs?",
  "Does your platform team have a charter with explicit scope and success metrics?",
  "Have you run a friction log or developer experience survey in the last quarter?",
  "Can a new developer ship their first change within their first week?",
];

const resources = [
  { label: "CNCF Platform Engineering Maturity Model", url: "https://tag-app-delivery.cncf.io/whitepapers/platform-eng-maturity-model/" },
  { label: "DORA Quick Check", url: "https://dora.dev/quickcheck/" },
  { label: "Accelerate (Book)", url: "https://itrevolution.com/product/accelerate/" },
  { label: "Team Topologies (Book)", url: "https://teamtopologies.com" },
];

export default function Day10() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-xs text-muted-foreground">Day 10 of 100</span>
        </div>
      </header>

      <article className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Day 10 · Foundations
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            Phase 1 Review & Reflection
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Congratulations — you've completed the Foundations phase! Today we consolidate everything you've learned, assess your platform maturity, and set goals for the next phase.
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Phase 1 Recap</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Over the last 9 days, you've built a comprehensive mental model for platform engineering. Here's what you've covered:
              </p>
              <div className="space-y-2">
                {phaseRecap.map((d) => (
                  <div key={d.day} className="flex gap-3 p-3 rounded-xl bg-secondary/50 border border-border">
                    <span className="shrink-0 w-7 h-7 rounded-full bg-accent/10 text-accent font-bold text-xs flex items-center justify-center">{d.day}</span>
                    <div>
                      <h4 className="text-sm font-semibold text-foreground">{d.title}</h4>
                      <p className="text-xs text-muted-foreground">{d.takeaway}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Platform Maturity Assessment</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Where does your organization sit on the platform maturity scale? Be honest — knowing your starting point is essential for setting realistic goals:
              </p>
              <div className="space-y-3">
                {maturityLevels.map((m) => (
                  <div key={m.level} className="p-4 rounded-xl bg-card border border-border">
                    <h4 className="text-sm font-semibold text-foreground mb-1">{m.level}</h4>
                    <p className="text-sm text-muted-foreground mb-2">{m.desc}</p>
                    <p className="text-xs text-muted-foreground italic">Indicators: {m.indicators}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Reflection Questions</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Answer these honestly for your organization. Each "no" is an opportunity:
              </p>
              <ul className="space-y-2">
                {reflectionQuestions.map((q, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <CheckCircle size={16} className="text-accent shrink-0 mt-0.5" />
                    <span className="text-sm">{q}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">What's Next: Phase 2 — Developer Portals & Service Catalogs</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                With the foundations in place, Phase 2 dives into the practical heart of platform engineering: building developer portals and service catalogs. You'll explore tools like Backstage, learn about software catalogs, create documentation frameworks, and build self-service workflows.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                The shift from theory to practice starts now. Everything you learned in Phase 1 — team topologies, cognitive load, Conway's Law, product thinking — will inform how you design and build your developer portal.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-2 mb-3">
                <BookOpen size={18} className="text-accent" />
                <h2 className="text-xl font-semibold text-foreground">Key Resources from Phase 1</h2>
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

            <DayExtra day={10} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Complete the maturity assessment above. Then write down three specific, measurable goals for your platform journey — one for the next 30 days, one for 60 days, and one for 90 days. Share them with your team or manager to create accountability.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/9" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 9
            </Link>
            <Link to="/100-days/day/11" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 11 <ArrowRight size={16} />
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
