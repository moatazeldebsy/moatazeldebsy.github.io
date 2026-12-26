import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, ExternalLink, KeyRound } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const secretsChallenges = [
  "Secrets scattered across .env files, CI variables, and Slack messages",
  "No rotation policy — secrets that haven't changed in years",
  "Hardcoded credentials in source code or Docker images",
  "No audit trail of who accessed what secret and when",
  "Shared service accounts instead of per-developer credentials",
];

const secretsManagementPrinciples = [
  { principle: "Centralized Store", desc: "All secrets live in a single, access-controlled vault — never in code, environment files, or chat." },
  { principle: "Automatic Rotation", desc: "Secrets are rotated on a schedule. Applications handle rotation gracefully without downtime." },
  { principle: "Least Privilege", desc: "Each service and developer gets only the secrets they need — nothing more." },
  { principle: "Audit Everything", desc: "Every secret access is logged. You should know who read what secret and when." },
  { principle: "Inject, Don't Embed", desc: "Secrets are injected at runtime via environment variables or mounted files — never baked into images." },
];

const configManagementPatterns = [
  { pattern: "Environment Variables", desc: "Simple, widely supported. Good for small numbers of config values.", bestFor: "Simple apps, 12-factor methodology" },
  { pattern: "Config Files (mounted)", desc: "YAML/JSON files mounted into containers. Good for complex, structured config.", bestFor: "Kubernetes ConfigMaps, complex apps" },
  { pattern: "Feature Flags", desc: "Runtime configuration that can be changed without deploys.", bestFor: "Gradual rollouts, A/B testing" },
  { pattern: "Config-as-Code", desc: "Config stored in Git, applied via CI/CD. Versioned and auditable.", bestFor: "GitOps workflows" },
];

const tools = [
  { name: "HashiCorp Vault", desc: "Industry-standard secrets management with dynamic secrets, encryption, and PKI.", url: "https://developer.hashicorp.com/vault" },
  { name: "AWS Secrets Manager", desc: "Managed secrets with automatic rotation for AWS services.", url: "https://aws.amazon.com/secrets-manager/" },
  { name: "External Secrets Operator", desc: "Kubernetes operator that syncs secrets from external stores into K8s secrets.", url: "https://external-secrets.io" },
  { name: "SOPS", desc: "Encrypts files with AWS KMS, GCP KMS, or PGP — secrets stay in Git, encrypted.", url: "https://github.com/getsops/sops" },
];

const resources = [
  { label: "HashiCorp Vault Getting Started", url: "https://developer.hashicorp.com/vault/tutorials/get-started" },
  { label: "External Secrets Operator Docs", url: "https://external-secrets.io/latest/" },
  { label: "12-Factor App - Config", url: "https://12factor.net/config" },
];

export default function Day27() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-sm font-medium text-accent">Day 27 / 100</span>
        </div>
      </header>

      <article className="py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <span className="text-sm font-medium text-accent">Phase 3 · Internal Developer Platforms</span>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">Secrets & Configuration Management</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Secrets management is where security meets developer experience. The best platforms make it easy to do the right thing — centralized secrets, automatic rotation, and zero hardcoded credentials.
            </p>
          </div>

          <div className="space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">The Secrets Problem</h2>
              <p className="text-sm text-muted-foreground mb-3">Most organizations struggle with secrets sprawl:</p>
              <ul className="space-y-2">
                {secretsChallenges.map((c, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-destructive mt-0.5">⚠️</span> {c}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <KeyRound size={20} className="text-accent" /> Secrets Management Principles
              </h2>
              <div className="space-y-3">
                {secretsManagementPrinciples.map((p) => (
                  <div key={p.principle} className="p-4 rounded-xl bg-card border border-border">
                    <h3 className="font-semibold text-foreground text-sm mb-1">{p.principle}</h3>
                    <p className="text-sm text-muted-foreground">{p.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Configuration Management Patterns</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-border rounded-lg overflow-hidden">
                  <thead className="bg-secondary/50">
                    <tr>
                      <th className="text-left p-3 font-medium text-foreground">Pattern</th>
                      <th className="text-left p-3 font-medium text-foreground">Description</th>
                      <th className="text-left p-3 font-medium text-foreground">Best For</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {configManagementPatterns.map((p) => (
                      <tr key={p.pattern}>
                        <td className="p-3 font-medium text-foreground">{p.pattern}</td>
                        <td className="p-3 text-muted-foreground">{p.desc}</td>
                        <td className="p-3 text-muted-foreground">{p.bestFor}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4">Tools</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {tools.map((t) => (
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

            <DayExtra day={27} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Conduct a secrets audit: Where are secrets stored today? How old are they? Who has access? Create a plan to centralize secrets management and implement rotation for your most critical credentials.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/26" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 26
            </Link>
            <Link to="/100-days/day/28" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 28 <ArrowRight size={16} />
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
