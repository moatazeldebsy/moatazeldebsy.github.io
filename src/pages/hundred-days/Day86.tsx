import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, Wrench, ExternalLink } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

export default function Day86() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link
            to="/100-days/platform"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Curriculum
          </Link>
          <span className="text-xs text-muted-foreground">Day 86 of 100</span>
        </div>
      </header>

      {/* Content */}
      <article className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Day 86 · Scaling & Culture
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            Platform Metrics & KPIs
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Measure platform success beyond uptime.
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Key Concepts</h2>
              <div className="grid gap-3">
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">Outcome Metrics</h4>
                  <p className="text-sm text-muted-foreground">Measure platform impact on developer productivity, not just platform uptime.</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">Leading Indicators</h4>
                  <p className="text-sm text-muted-foreground">Track adoption rates and satisfaction as leading indicators of success.</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">Lagging Indicators</h4>
                  <p className="text-sm text-muted-foreground">Deployment frequency, incident rate, and onboarding time as lagging indicators.</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">Balanced Scorecard</h4>
                  <p className="text-sm text-muted-foreground">Combine operational, adoption, satisfaction, and business metrics.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Patterns & Practices</h2>
              <div className="grid gap-3">
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">Platform Scorecard</h4>
                  <p className="text-sm text-muted-foreground">A dashboard combining all key platform metrics for executive reporting.</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">Team-Level Impact</h4>
                  <p className="text-sm text-muted-foreground">Measure how platform adoption affects individual team performance.</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">Cost Attribution</h4>
                  <p className="text-sm text-muted-foreground">Track and attribute platform costs to consuming teams.</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">Benchmark Tracking</h4>
                  <p className="text-sm text-muted-foreground">Compare metrics against industry benchmarks and historical trends.</p>
                </div>
              </div>
            </section>

            <section>
              <div className="flex items-center gap-2 mb-3">
                <Wrench size={18} className="text-accent" />
                <h2 className="text-xl font-semibold text-foreground">Tools to Explore</h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <a
                  href="https://grafana.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-card border border-border hover:border-accent/40 transition-colors group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-semibold text-foreground">Grafana</h4>
                    <ExternalLink size={14} className="text-muted-foreground group-hover:text-accent transition-colors" />
                  </div>
                  <p className="text-xs text-muted-foreground">Build platform metrics dashboards.</p>
                </a>
                <a
                  href="https://www.port.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-card border border-border hover:border-accent/40 transition-colors group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-semibold text-foreground">Port Scorecards</h4>
                    <ExternalLink size={14} className="text-muted-foreground group-hover:text-accent transition-colors" />
                  </div>
                  <p className="text-xs text-muted-foreground">Track service maturity and platform adoption.</p>
                </a>
              </div>
            </section>

            <section>
              <div className="flex items-center gap-2 mb-3">
                <BookOpen size={18} className="text-accent" />
                <h2 className="text-xl font-semibold text-foreground">Resources</h2>
              </div>
              <ul className="space-y-2">
                <li>
                  <a
                    href="https://dora.dev"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
                  >
                    <ExternalLink size={13} />
                    DORA Metrics
                  </a>
                </li>
                <li>
                  <a
                    href="https://platformengineering.org"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
                  >
                    <ExternalLink size={13} />
                    Platform Engineering KPIs
                  </a>
                </li>
              </ul>
            </section>

            <DayExtra day={86} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Design a platform scorecard with 5-7 metrics covering adoption, developer satisfaction, operational health, and business impact. Set baselines and quarterly targets.
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link
              to="/100-days/day/85"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft size={16} />
              Day 85
            </Link>
            <Link
              to="/100-days/day/87"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Day 87
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </article>

      {/* Footer */}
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