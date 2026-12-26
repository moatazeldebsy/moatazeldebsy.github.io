import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, ExternalLink } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const useCases = [
  { title: "Unit Test Generation", desc: "Feed the LLM a function + its types. Get a baseline of happy-path and edge-case unit tests in seconds. Best ROI for green-field code." },
  { title: "Coverage Gap Filling", desc: "Use a coverage report to identify uncovered branches. Prompt the LLM with the function and the missed branch — it generates targeted tests." },
  { title: "E2E from User Stories", desc: "Tools like Playwright + LLM agents can turn 'as a user, I want to checkout' into a runnable E2E test. Great for smoke coverage." },
  { title: "Self-Healing Tests", desc: "When a selector breaks, the LLM proposes a fix based on the new DOM. Reduces flaky-test maintenance — but always require human approval before merge." },
];

const practices = [
  "Treat AI-generated tests as a first draft — always review for false confidence (a test that 'passes' but asserts the wrong thing).",
  "Never let AI generate the assertion AND the implementation in the same loop — that's a tautology, not a test.",
  "Use AI to generate edge cases you'd miss: nulls, empty lists, unicode, boundary values, race conditions.",
  "Track 'AI-generated test' as a metric — what % of your suite is AI-authored, and what's its mutation score?",
  "Require ADR-level review before letting AI auto-merge test fixes in CI.",
];

const resources = [
  { label: "Qodo", url: "https://www.qodo.ai" },
  { label: "Diffblue Cover", url: "https://www.diffblue.com" },
  { label: "GitHub Copilot for Tests", url: "https://docs.github.com/en/copilot" },
  { label: "Playwright", url: "https://playwright.dev" },
];

export default function Day91() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-xs text-muted-foreground">Day 91 of 100</span>
        </div>
      </header>

      <article className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Day 91 · Advanced Patterns & Career
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            AI-Assisted Test Generation
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            LLMs are exceptionally good at writing tests — and exceptionally good at writing tests that pass for the wrong reasons. Here's how to use them as a force multiplier without losing real coverage.
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Where AI Actually Helps</h2>
              <div className="space-y-3">
                {useCases.map((u) => (
                  <div key={u.title} className="p-4 rounded-xl bg-card border border-border">
                    <h4 className="text-sm font-semibold text-foreground mb-1">{u.title}</h4>
                    <p className="text-sm text-muted-foreground">{u.desc}</p>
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

            <DayExtra day={91} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Pick one untested function in your codebase. Use Copilot or Qodo to generate unit tests for it. Run mutation testing (Stryker, PIT) on the result — how many mutants does the AI suite actually kill?
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/90" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 90
            </Link>
            <Link to="/100-days/day/92" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 92 <ArrowRight size={16} />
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
