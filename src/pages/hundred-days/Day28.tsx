import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, ExternalLink, Cloud } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const multiCloudDrivers = [
  { driver: "Regulatory Compliance", desc: "Data residency laws may require workloads in specific regions or providers." },
  { driver: "Vendor Risk Mitigation", desc: "Avoid dependency on a single provider's pricing, reliability, or roadmap." },
  { driver: "Best-of-Breed Services", desc: "Use GCP for ML, AWS for general compute, Azure for enterprise integrations." },
  { driver: "Acquisitions", desc: "Merging companies often brings different cloud footprints together." },
];

const abstractionLayers = [
  { layer: "Infrastructure Abstraction", desc: "Use tools like Terraform or Crossplane to define resources in a cloud-agnostic way.", tools: "Terraform, Pulumi, Crossplane" },
  { layer: "Container Orchestration", desc: "Kubernetes provides a consistent compute layer across any cloud.", tools: "EKS, GKE, AKS, k3s" },
  { layer: "Service Mesh", desc: "Abstract networking, security, and observability across clusters and clouds.", tools: "Istio, Linkerd, Consul Connect" },
  { layer: "Platform Orchestrator", desc: "Coordinate deployments and config across multiple clouds from a single interface.", tools: "Humanitec, Kratix" },
];

const vendorLockInSpectrum = [
  { level: "High Lock-in", examples: "AWS Lambda, DynamoDB, Azure Functions, Cloud Spanner", mitigation: "Accept and optimize — these services are worth the trade-off" },
  { level: "Medium Lock-in", examples: "RDS, Cloud SQL, managed Kafka", mitigation: "Use standard protocols (SQL, Kafka API) — migration is possible" },
  { level: "Low Lock-in", examples: "Kubernetes, PostgreSQL, Redis, S3-compatible storage", mitigation: "Portable by design — multi-cloud ready" },
];

const resources = [
  { label: "Crossplane - Universal Cloud APIs", url: "https://www.crossplane.io" },
  { label: "Terraform Multi-Cloud", url: "https://developer.hashicorp.com/terraform/tutorials" },
  { label: "CNCF Cloud Native Landscape", url: "https://landscape.cncf.io" },
];

export default function Day28() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-sm font-medium text-accent">Day 28 / 100</span>
        </div>
      </header>

      <article className="py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <span className="text-sm font-medium text-accent">Phase 3 · Internal Developer Platforms</span>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">Multi-Cloud & Hybrid Strategies</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Many organizations operate across multiple clouds — by choice or circumstance. A well-designed platform abstracts cloud differences so developers don't have to think about which cloud they're deploying to.
            </p>
          </div>

          <div className="space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Cloud size={20} className="text-accent" /> Why Multi-Cloud?
              </h2>
              <div className="space-y-3">
                {multiCloudDrivers.map((d) => (
                  <div key={d.driver} className="p-4 rounded-xl bg-card border border-border">
                    <h3 className="font-semibold text-foreground text-sm mb-1">{d.driver}</h3>
                    <p className="text-sm text-muted-foreground">{d.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">Abstraction Layers</h2>
              <div className="space-y-3">
                {abstractionLayers.map((l) => (
                  <div key={l.layer} className="p-4 rounded-xl bg-secondary/50 border border-border">
                    <h4 className="font-medium text-foreground text-sm mb-1">{l.layer}</h4>
                    <p className="text-xs text-muted-foreground mb-1">{l.desc}</p>
                    <p className="text-xs text-muted-foreground"><span className="font-medium text-foreground">Tools:</span> {l.tools}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Vendor Lock-in Spectrum</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-border rounded-lg overflow-hidden">
                  <thead className="bg-secondary/50">
                    <tr>
                      <th className="text-left p-3 font-medium text-foreground">Level</th>
                      <th className="text-left p-3 font-medium text-foreground">Examples</th>
                      <th className="text-left p-3 font-medium text-foreground">Mitigation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {vendorLockInSpectrum.map((v) => (
                      <tr key={v.level}>
                        <td className="p-3 font-medium text-foreground">{v.level}</td>
                        <td className="p-3 text-muted-foreground">{v.examples}</td>
                        <td className="p-3 text-muted-foreground">{v.mitigation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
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

            <DayExtra day={28} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Inventory your organization's cloud services. Classify each by vendor lock-in level (high/medium/low). For high lock-in services, decide: is the value worth the trade-off, or should you plan a migration path?
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/27" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 27
            </Link>
            <Link to="/100-days/day/29" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 29 <ArrowRight size={16} />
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
