import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, ExternalLink, CheckCircle } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const phaseRecap = [
  { day: 11, title: "What is a Developer Portal?", takeaway: "A developer portal is the front door to your platform — centralizing discovery, docs, templates, and self-service workflows." },
  { day: 12, title: "Introduction to Backstage", takeaway: "Backstage is the CNCF standard for developer portals — extensible via plugins with a software catalog at its core." },
  { day: 13, title: "Service Catalogs & Ownership", takeaway: "Every service needs an explicit owner. Catalogs make ownership discoverable and enforceable." },
  { day: 14, title: "Software Templates & Scaffolding", takeaway: "Golden-path templates let developers create production-ready services in minutes with best practices built in." },
  { day: 15, title: "API Documentation & Discovery", takeaway: "Generate docs from specs (OpenAPI, AsyncAPI, GraphQL). Make every API findable and testable from the portal." },
  { day: 16, title: "TechDocs & Documentation-as-Code", takeaway: "Docs live with code, are versioned together, and rendered automatically via MkDocs and TechDocs." },
  { day: 17, title: "Port.io & No-Code Portals", takeaway: "No-code portals like Port offer quick time-to-value with blueprints, self-service actions, and scorecards." },
  { day: 18, title: "Search & Discoverability", takeaway: "Unified search across services, APIs, docs, and teams. If developers can't find it, it doesn't exist." },
  { day: 19, title: "Portal Adoption Strategies", takeaway: "Adoption requires solving real pain, integrating into workflows, developer advocacy, and measuring success." },
];

const evaluationCriteria = [
  { criteria: "Time to Value", question: "How quickly can you get a useful portal running?" },
  { criteria: "Customization", question: "Can you tailor it to your org's specific workflows and tools?" },
  { criteria: "Integration Ecosystem", question: "Does it connect to your CI/CD, cloud, monitoring, and incident tools?" },
  { criteria: "Maintenance Burden", question: "How much engineering time does it take to keep running and up to date?" },
  { criteria: "Search Quality", question: "Can developers find what they need in <30 seconds?" },
  { criteria: "Self-Service Capabilities", question: "Can developers provision resources without filing tickets?" },
  { criteria: "Scalability", question: "Will it work for 10 services? 100? 1,000?" },
  { criteria: "Community & Support", question: "Is there an active community, documentation, and vendor support?" },
];

const handsOnChecklist = [
  "Set up a Backstage instance OR create a Port account",
  "Register at least 3 services in your catalog with complete metadata",
  "Create one software template for your most common service type",
  "Set up TechDocs for at least one service",
  "Define a scorecard with 3 production-readiness criteria",
  "Share the portal with 2 colleagues and collect their feedback",
  "Document 3 improvements based on that feedback",
];

const resources = [
  { label: "Backstage Getting Started", url: "https://backstage.io/docs/getting-started/" },
  { label: "Port Quickstart", url: "https://docs.port.io/getting-started/overview/" },
  { label: "CNCF Developer Portal Landscape", url: "https://internaldeveloperplatform.org/developer-portals/" },
  { label: "Backstage Community", url: "https://backstage.io/community" },
];

export default function Day20() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-xs text-muted-foreground">Day 20 of 100</span>
        </div>
      </header>

      <article className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Day 20 · Developer Portals & Catalogs
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            Phase 2 Review & Hands-On
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            You've completed Phase 2! You now understand developer portals, service catalogs, documentation-as-code, and adoption strategies. Today we consolidate everything and get hands-on with a portal tool.
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Phase 2 Recap</h2>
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
              <h2 className="text-xl font-semibold text-foreground mb-3">Portal Evaluation Criteria</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Use these criteria when evaluating portal tools for your organization:
              </p>
              <div className="space-y-3">
                {evaluationCriteria.map((e) => (
                  <div key={e.criteria} className="p-3 rounded-xl bg-card border border-border">
                    <h4 className="text-sm font-semibold text-foreground mb-0.5">{e.criteria}</h4>
                    <p className="text-xs text-muted-foreground">{e.question}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Hands-On Checklist</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Complete as many of these as you can this week:
              </p>
              <ul className="space-y-2">
                {handsOnChecklist.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <CheckCircle size={16} className="text-accent shrink-0 mt-0.5" />
                    <span className="text-sm">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">What's Next: Phase 3 — Internal Developer Platforms</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                With your portal foundation in place, Phase 3 takes you deeper into the full Internal Developer Platform (IDP). You'll explore golden paths, self-service infrastructure, platform abstractions, and how to design an IDP that scales with your organization.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                The portal is your front door — the IDP is the entire building behind it.
              </p>
            </section>

            <section>
              <div className="flex items-center gap-2 mb-3">
                <BookOpen size={18} className="text-accent" />
                <h2 className="text-xl font-semibold text-foreground">Key Resources from Phase 2</h2>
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

            <DayExtra day={20} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Complete the hands-on checklist above. Then write a one-page proposal for your organization's developer portal — which tool, which use cases first, and how you'll measure success. Share it with your team lead or engineering manager.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/19" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 19
            </Link>
            <Link to="/100-days/day/21" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 21 <ArrowRight size={16} />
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
