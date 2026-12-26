import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, ExternalLink, CheckCircle } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const phaseRecap = [
  { day: 21, title: "Anatomy of an IDP", takeaway: "An IDP has four layers: portal, orchestrator, integrations, and resources. Each layer has a distinct role." },
  { day: 22, title: "Golden Paths & Paved Roads", takeaway: "Golden paths make the right thing the easy thing — opinionated defaults with guardrails, not gates." },
  { day: 23, title: "Self-Service Infrastructure", takeaway: "Replace tickets with self-service workflows. Add guardrails, quotas, and visibility." },
  { day: 24, title: "Platform Orchestration", takeaway: "Orchestrators manage resource graphs, environment awareness, and drift detection." },
  { day: 25, title: "Environment Management", takeaway: "Maintain parity across environments. Preview environments accelerate development." },
  { day: 26, title: "Database & State Management", takeaway: "Provide DB-as-a-Service with automated provisioning, migrations, and backups." },
  { day: 27, title: "Secrets & Configuration", takeaway: "Centralize secrets, automate rotation, inject at runtime — never embed in code." },
  { day: 28, title: "Multi-Cloud & Hybrid", takeaway: "Abstract cloud differences. Accept strategic lock-in, mitigate tactical lock-in." },
  { day: 29, title: "Platform APIs & Contracts", takeaway: "Version your platform APIs. Define contracts for resources, SLOs, interfaces, and migrations." },
];

const architectureExercise = [
  "Company profile: 200 engineers, 40 services, AWS primary, some GCP ML workloads",
  "Draw the four IDP layers for this company",
  "Choose tools for each layer (portal, orchestrator, IaC, cloud)",
  "Design 3 golden paths: new microservice, new data pipeline, new frontend app",
  "Define self-service capabilities: what can developers provision on their own?",
  "Outline a secrets management strategy using a centralized vault",
  "Create platform API contracts for the top 3 developer interactions",
  "Define SLOs for platform services (provisioning time, uptime, incident response)",
];

const resources = [
  { label: "Humanitec IDP Reference Architecture", url: "https://humanitec.com/blog/what-is-an-internal-developer-platform" },
  { label: "CNCF Platforms White Paper", url: "https://tag-app-delivery.cncf.io/whitepapers/platforms/" },
  { label: "Platform Engineering Community", url: "https://platformengineering.org" },
];

export default function Day30() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-sm font-medium text-accent">Day 30 / 100</span>
        </div>
      </header>

      <article className="py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <span className="text-sm font-medium text-accent">Phase 3 · Internal Developer Platforms</span>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">Phase 3 Review & Architecture Exercise</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              You've now explored the full anatomy of an Internal Developer Platform. Today, consolidate your knowledge by reviewing the phase and designing an IDP architecture for a hypothetical company.
            </p>
          </div>

          <div className="space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <BookOpen size={20} className="text-accent" /> Phase 3 Recap
              </h2>
              <div className="space-y-3">
                {phaseRecap.map((r) => (
                  <div key={r.day} className="p-4 rounded-xl bg-card border border-border">
                    <div className="flex items-center gap-2 mb-1">
                      <CheckCircle size={14} className="text-accent" />
                      <h3 className="font-semibold text-foreground text-sm">Day {r.day}: {r.title}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground ml-6">{r.takeaway}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">🏗️ Architecture Exercise</h2>
              <p className="text-sm text-muted-foreground mb-4">
                Design an IDP architecture for the following scenario. Work through each step and document your decisions.
              </p>
              <ol className="space-y-3">
                {architectureExercise.map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <span className="w-6 h-6 rounded-full bg-accent/10 text-accent text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">What's Next: Phase 4</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                In Phase 4, we'll dive into <span className="font-medium text-foreground">CI/CD & Automation</span> — pipeline design, GitOps, deployment strategies, build systems, artifact management, and release automation. The IDP architecture you've designed will serve as the foundation for the automation layer.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Resources</h2>
              <ul className="space-y-2">
                {resources.map((r) => (
                  <li key={r.url}>
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-accent hover:underline">
                      <ExternalLink size={14} /> {r.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            <DayExtra day={30} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Complete the architecture exercise above. Create a diagram (use Miro, Excalidraw, or pen-and-paper) of your IDP design. Share it with a colleague for feedback. Compare your design with the reference architectures in the resources.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/29" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 29
            </Link>
            <Link to="/100-days/day/31" className="inline-flex items-center gap-2 text-sm text-accent hover:underline">
              Day 31 <ArrowRight size={16} />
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
