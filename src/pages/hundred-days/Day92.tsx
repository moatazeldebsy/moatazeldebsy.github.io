import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, ExternalLink } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const finopsPillars = [
  { title: "Cost Attribution per Team", desc: "Tag every resource with team/service ownership. Use Kubernetes labels, cloud tags, and billing exports to attribute costs accurately." },
  { title: "Showback vs Chargeback", desc: "Showback: teams see their costs but aren't billed. Chargeback: costs are allocated to team budgets. Start with showback to build awareness." },
  { title: "Right-Sizing & Spot Instances", desc: "Analyze actual resource usage vs provisioned capacity. Use spot/preemptible instances for stateless workloads to cut costs 60-90%." },
  { title: "Platform Cost Dashboards", desc: "Embed cost visibility into your developer portal. Let teams see real-time spend alongside deployment and performance metrics." },
];

const practices = [
  "Set resource requests and limits on every workload — don't let teams over-provision by default.",
  "Automate idle resource cleanup — dev environments, preview deployments, and unused storage.",
  "Run weekly FinOps reviews with the top 5 spending teams to identify optimization opportunities.",
  "Build cost guardrails into golden paths — default instance sizes, auto-scaling policies, and TTLs.",
  "Track cost-per-deployment and cost-per-developer as platform efficiency metrics.",
];

const resources = [
  { label: "FinOps Foundation", url: "https://www.finops.org" },
  { label: "FinOps Framework", url: "https://www.finops.org/framework/" },
  { label: "Kubecost", url: "https://www.ibm.com/products/kubecost" },
  { label: "AWS Cost Explorer", url: "https://aws.amazon.com/aws-cost-management/aws-cost-explorer/" },
];

export default function Day92() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-xs text-muted-foreground">Day 92 of 100</span>
        </div>
      </header>

      <article className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Day 92 · Advanced Patterns & Career
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            FinOps & Cloud Cost Management for Platforms
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            A great platform doesn't just make developers fast — it makes cloud spend visible and optimizable. Today we embed FinOps practices into your IDP from day one.
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">FinOps Pillars for Platform Teams</h2>
              <div className="space-y-3">
                {finopsPillars.map((p) => (
                  <div key={p.title} className="p-4 rounded-xl bg-card border border-border">
                    <h4 className="text-sm font-semibold text-foreground mb-1">{p.title}</h4>
                    <p className="text-sm text-muted-foreground">{p.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Best Practices</h2>
              <ul className="space-y-2">
                {practices.map((p, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-accent/10 text-accent font-bold text-xs flex items-center justify-center mt-0.5">{i + 1}</span>
                    <span className="text-sm">{p}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <div className="flex items-center gap-2 mb-3">
                <BookOpen size={18} className="text-accent" />
                <h2 className="text-xl font-semibold text-foreground">Resources</h2>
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

            <DayExtra day={92} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Check if your Kubernetes workloads have resource requests and limits set. Identify the top 3 over-provisioned services and calculate potential savings from right-sizing them.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/91" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 91
            </Link>
            <Link to="/100-days/day/93" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 93 <ArrowRight size={16} />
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
