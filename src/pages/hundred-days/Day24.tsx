import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, ExternalLink, Workflow } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const orchestratorRoles = [
  { role: "Intent Translation", desc: "Converts developer requests ('I need a database') into infrastructure actions (Terraform apply, Helm install)." },
  { role: "Resource Graph Management", desc: "Understands dependencies between resources — a service needs a database, which needs a VPC, which needs a subnet." },
  { role: "Environment Awareness", desc: "Applies the right configuration for dev vs. staging vs. production automatically." },
  { role: "Drift Detection", desc: "Continuously reconciles desired state with actual state and corrects deviations." },
];

const scoreExample = `apiVersion: score.dev/v1b1
metadata:
  name: my-service
containers:
  main:
    image: .
    variables:
      DB_HOST: \${resources.db.host}
      DB_PORT: \${resources.db.port}
resources:
  db:
    type: postgres
  dns:
    type: dns
  route:
    type: route
    params:
      host: \${resources.dns.host}
      path: /
      port: 8080`;

const orchestratorTools = [
  { name: "Humanitec Platform Orchestrator", desc: "Commercial platform orchestrator with resource graphs, dynamic config injection, and environment management.", url: "https://humanitec.com" },
  { name: "Kratix", desc: "Open-source framework for building platforms with Kubernetes-native promises and compound resources.", url: "https://kratix.io" },
  { name: "Score", desc: "Open-source workload specification that eliminates config file management across environments.", url: "https://score.dev" },
  { name: "Crossplane", desc: "Kubernetes-native infrastructure orchestration using custom resources and compositions.", url: "https://www.crossplane.io" },
];

const resources = [
  { label: "Score Specification", url: "https://score.dev" },
  { label: "Humanitec Resource Graphs", url: "https://developer.humanitec.com" },
  { label: "Crossplane Compositions", url: "https://docs.crossplane.io/latest/composition/compositions/" },
];

export default function Day24() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-sm font-medium text-accent">Day 24 / 100</span>
        </div>
      </header>

      <article className="py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <span className="text-sm font-medium text-accent">Phase 3 · Internal Developer Platforms</span>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">Platform Orchestration</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Platform orchestrators are the brains of an IDP — they coordinate resource provisioning, manage dependencies, and ensure consistent deployments across environments. Today we explore how they work and when you need one.
            </p>
          </div>

          <div className="space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Workflow size={20} className="text-accent" /> What Does an Orchestrator Do?
              </h2>
              <div className="space-y-3">
                {orchestratorRoles.map((r) => (
                  <div key={r.role} className="p-4 rounded-xl bg-card border border-border">
                    <h3 className="font-semibold text-foreground text-sm mb-1">{r.role}</h3>
                    <p className="text-sm text-muted-foreground">{r.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">The Score Specification</h2>
              <p className="text-sm text-muted-foreground mb-3">
                Score is a developer-centric workload spec that describes what a service needs without specifying how to provision it. The orchestrator handles the "how" based on the target environment.
              </p>
              <pre className="bg-secondary/50 border border-border rounded-xl p-4 text-xs text-foreground overflow-x-auto">
                <code>{scoreExample}</code>
              </pre>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">Orchestration Tools</h2>
              <div className="space-y-3">
                {orchestratorTools.map((t) => (
                  <div key={t.name} className="p-4 rounded-xl bg-secondary/50 border border-border">
                    <h4 className="font-medium text-foreground text-sm mb-1">{t.name}</h4>
                    <p className="text-xs text-muted-foreground mb-2">{t.desc}</p>
                    <a href={t.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs text-accent hover:underline">
                      <ExternalLink size={12} /> Learn more
                    </a>
                  </div>
                ))}
              </div>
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

            <DayExtra day={24} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Write a Score-like specification for one of your services. List all the resources it needs (database, cache, DNS, routes) and the config it expects. How many of those are currently provisioned manually?
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/23" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 23
            </Link>
            <Link to="/100-days/day/25" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 25 <ArrowRight size={16} />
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
