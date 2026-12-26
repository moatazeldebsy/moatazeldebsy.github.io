import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, ExternalLink } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const concepts = [
  { title: "Consumer-Driven Contracts", desc: "The consumer of an API defines the contract it expects. The provider verifies it can fulfill all consumer contracts before deploying. No more 'works on my service' bugs." },
  { title: "Pact Broker", desc: "A central registry of contracts and verification results. Becomes the source of truth for what versions of services are safe to deploy together." },
  { title: "Quality Gates in CI", desc: "Block merges when contract verification fails, coverage drops below threshold, or security scans find criticals. Make quality non-negotiable, not optional." },
  { title: "Test Pyramid Rebalanced", desc: "Push tests down: 70% unit, 20% contract/component, 10% E2E. Contract tests replace most of the brittle, slow E2E layer." },
];

const practices = [
  "Write contract tests on the consumer side — they describe exactly how your service uses the provider.",
  "Run provider verification against every contract in the broker on every PR — fail fast on breaking changes.",
  "Use 'can-i-deploy' checks before promoting a service to staging or prod.",
  "Add quality gates that block merges on coverage drops, contract failures, or new flaky tests.",
  "Quarantine flaky tests within 24 hours — never let red builds become normal.",
];

const resources = [
  { label: "Pact Documentation", url: "https://docs.pact.io" },
  { label: "PactFlow", url: "https://pactflow.io" },
  { label: "Consumer-Driven Contracts (Martin Fowler)", url: "https://martinfowler.com/articles/consumerDrivenContracts.html" },
  { label: "Playwright", url: "https://playwright.dev" },
];

export default function Day37() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-xs text-muted-foreground">Day 37 of 100</span>
        </div>
      </header>

      <article className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Day 37 · CI/CD & Automation
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            Contract Testing & Quality Gates
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            End-to-end tests are slow, brittle, and rarely catch the bugs that matter. Today we replace them with consumer-driven contract tests so teams ship independently with real confidence.
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Key Concepts</h2>
              <div className="space-y-3">
                {concepts.map((c) => (
                  <div key={c.title} className="p-4 rounded-xl bg-card border border-border">
                    <h4 className="text-sm font-semibold text-foreground mb-1">{c.title}</h4>
                    <p className="text-sm text-muted-foreground">{c.desc}</p>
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

            <DayExtra day={37} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Pick one consumer-provider pair in your system. Write a Pact consumer test today, publish to a broker (or local file), and run provider verification. Notice how much faster it runs than the equivalent E2E test.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/36" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 36
            </Link>
            <Link to="/100-days/day/38" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 38 <ArrowRight size={16} />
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
