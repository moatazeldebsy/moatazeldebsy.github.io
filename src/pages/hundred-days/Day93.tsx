import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, ExternalLink } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const techniques = [
  { title: "Anomaly Detection", desc: "Train models on normal latency, error rate, and throughput patterns. Alert when behavior deviates significantly — even before crossing static thresholds." },
  { title: "Log Clustering", desc: "Group similar log lines automatically. Replace 100k log entries with 12 clusters — turning the impossible 'find the new error' problem into a 30-second scan." },
  { title: "Predictive Alerting", desc: "Use trend analysis (e.g. disk fill rate, memory pressure) to alert before SLO breach, not after. Buys you hours instead of seconds to react." },
  { title: "Incident Auto-Triage", desc: "Correlate alerts across services to identify the root component first. Route to the right on-call automatically using service-graph + change-history data." },
];

const practices = [
  "Start with one noisy alert. Let an AIOps tool cluster the underlying events before you tune thresholds — you'll often find one root cause behind 50 pages.",
  "Always show the model's confidence and the evidence trail. Black-box alerts erode on-call trust faster than any false positive.",
  "Feed deployment events into your AIOps pipeline — 70%+ of incidents correlate with a recent change.",
  "Set a 'human override' policy — predictive alerts route to a triage queue first, not directly to on-call, until you trust the model.",
  "Measure noise reduction (% alerts suppressed) and missed-incident rate quarterly. Both must improve.",
];

const resources = [
  { label: "Datadog Watchdog", url: "https://docs.datadoghq.com/watchdog/" },
  { label: "Dynatrace Intelligence", url: "https://www.dynatrace.com/platform/artificial-intelligence/" },
  { label: "New Relic AI", url: "https://newrelic.com/platform/applied-intelligence" },
  { label: "Grafana Cloud AI Tools", url: "https://grafana.com/docs/grafana-cloud/ai-tools/" },
  { label: "Google SRE: Eliminating Toil", url: "https://sre.google/sre-book/eliminating-toil/" },
];

export default function Day93() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-xs text-muted-foreground">Day 93 of 100</span>
        </div>
      </header>

      <article className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Day 93 · Advanced Patterns & Career
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            Predictive Incident Detection (AIOps)
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Static thresholds and runbooks only get you so far. AIOps shifts you from reactive firefighting to predictive prevention — but only if you keep humans in the loop and measure ruthlessly.
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Core Techniques</h2>
              <div className="space-y-3">
                {techniques.map((t) => (
                  <div key={t.title} className="p-4 rounded-xl bg-card border border-border">
                    <h4 className="text-sm font-semibold text-foreground mb-1">{t.title}</h4>
                    <p className="text-sm text-muted-foreground">{t.desc}</p>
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

            <DayExtra day={93} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Pull your last 30 days of pages. Cluster them by root cause manually — how many distinct issues actually fired the alerts? That ratio is your AIOps opportunity.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/92" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 92
            </Link>
            <Link to="/100-days/day/94" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 94 <ArrowRight size={16} />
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
