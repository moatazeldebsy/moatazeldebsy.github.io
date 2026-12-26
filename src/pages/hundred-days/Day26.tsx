import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, ExternalLink, Database } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const dbAsServiceFeatures = [
  { feature: "One-Click Provisioning", desc: "Developers request a database and get it in minutes — no tickets, no waiting." },
  { feature: "Automated Backups", desc: "Daily automated backups with point-in-time recovery, managed by the platform." },
  { feature: "Schema Migrations", desc: "Built-in migration tooling that runs as part of the deployment pipeline." },
  { feature: "Connection Management", desc: "Connection strings injected via secrets management — no hardcoded credentials." },
  { feature: "Monitoring & Alerts", desc: "Pre-configured dashboards for query performance, connections, and storage usage." },
];

const migrationStrategies = [
  { strategy: "Forward-Only Migrations", desc: "Never write 'down' migrations. Roll forward with compensating changes.", pros: "Simpler, safer in production", cons: "Harder to undo mistakes locally" },
  { strategy: "Blue-Green Database", desc: "Run old and new schema versions in parallel during transitions.", pros: "Zero-downtime migrations", cons: "Complex, requires dual-write logic" },
  { strategy: "Expand-Contract Pattern", desc: "Expand the schema first (add new columns/tables), migrate data, then contract (remove old ones).", pros: "Safe for distributed systems", cons: "Multiple deploy cycles needed" },
];

const tools = [
  { name: "Amazon RDS / Aurora", desc: "Managed relational databases with automated backups, read replicas, and scaling.", url: "https://aws.amazon.com/rds/" },
  { name: "PlanetScale", desc: "Managed MySQL (Vitess) and Postgres with database branching workflows.", url: "https://planetscale.com" },
  { name: "Cloud SQL", desc: "Google Cloud's managed PostgreSQL, MySQL, and SQL Server service.", url: "https://cloud.google.com/sql" },
  { name: "Flyway / Liquibase", desc: "Database migration tools that version-control schema changes.", url: "https://www.red-gate.com/products/flyway/community/" },
];

const resources = [
  { label: "PlanetScale - Schema Changes", url: "https://planetscale.com/docs/vitess/schema-changes" },
  { label: "Flyway Documentation", url: "https://documentation.red-gate.com/flyway" },
  { label: "Expand-Contract Pattern", url: "https://openpracticelibrary.com/practice/expand-and-contract-pattern/" },
];

export default function Day26() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-sm font-medium text-accent">Day 26 / 100</span>
        </div>
      </header>

      <article className="py-12 md:py-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <span className="text-sm font-medium text-accent">Phase 3 · Internal Developer Platforms</span>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mt-2 mb-4">Database & State Management</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Databases are often the most complex part of any application. A great platform provides managed database experiences — from provisioning to migrations to backups — so developers can focus on data, not infrastructure.
            </p>
          </div>

          <div className="space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                <Database size={20} className="text-accent" /> Database-as-a-Service Features
              </h2>
              <div className="space-y-3">
                {dbAsServiceFeatures.map((f) => (
                  <div key={f.feature} className="p-4 rounded-xl bg-card border border-border">
                    <h3 className="font-semibold text-foreground text-sm mb-1">{f.feature}</h3>
                    <p className="text-sm text-muted-foreground">{f.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Migration Strategies</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border border-border rounded-lg overflow-hidden">
                  <thead className="bg-secondary/50">
                    <tr>
                      <th className="text-left p-3 font-medium text-foreground">Strategy</th>
                      <th className="text-left p-3 font-medium text-foreground">Description</th>
                      <th className="text-left p-3 font-medium text-foreground">Pros</th>
                      <th className="text-left p-3 font-medium text-foreground">Cons</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {migrationStrategies.map((m) => (
                      <tr key={m.strategy}>
                        <td className="p-3 font-medium text-foreground">{m.strategy}</td>
                        <td className="p-3 text-muted-foreground">{m.desc}</td>
                        <td className="p-3 text-muted-foreground">{m.pros}</td>
                        <td className="p-3 text-muted-foreground">{m.cons}</td>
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

            <DayExtra day={26} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Review how databases are provisioned and managed in your organization. Document the current process (how long it takes, who's involved) and design an ideal self-service workflow using the DB-as-a-Service features above.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/25" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 25
            </Link>
            <Link to="/100-days/day/27" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 27 <ArrowRight size={16} />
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
