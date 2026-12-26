import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, Wrench, ExternalLink } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

export default function Day65() {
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
          <span className="text-xs text-muted-foreground">Day 65 of 100</span>
        </div>
      </header>

      {/* Content */}
      <article className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Day 65 · Developer Productivity
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            Developer Onboarding
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Reduce time-to-first-commit for new developers from weeks to hours.
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Key Concepts</h2>
              <div className="grid gap-3">
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">Time to First Commit</h4>
                  <p className="text-sm text-muted-foreground">Measure how long it takes a new developer to make their first meaningful contribution.</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">Self-Service Setup</h4>
                  <p className="text-sm text-muted-foreground">New developers should be able to set up their environment without help.</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">Progressive Disclosure</h4>
                  <p className="text-sm text-muted-foreground">Don&#39;t overwhelm new hires — reveal complexity gradually.</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">Buddy System</h4>
                  <p className="text-sm text-muted-foreground">Pair new developers with experienced team members for their first weeks.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Patterns & Practices</h2>
              <div className="grid gap-3">
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">One-Command Setup</h4>
                  <p className="text-sm text-muted-foreground">A single command that sets up the entire development environment.</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">Cloud Development Environments</h4>
                  <p className="text-sm text-muted-foreground">Pre-configured cloud IDEs that are ready to code in minutes.</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">Onboarding Checklists</h4>
                  <p className="text-sm text-muted-foreground">Structured checklists covering tools, access, codebase orientation, and first tasks.</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">Sample Applications</h4>
                  <p className="text-sm text-muted-foreground">Reference apps that demonstrate team standards and patterns.</p>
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
                  href="https://github.com/features/codespaces"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-card border border-border hover:border-accent/40 transition-colors group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-semibold text-foreground">GitHub Codespaces</h4>
                    <ExternalLink size={14} className="text-muted-foreground group-hover:text-accent transition-colors" />
                  </div>
                  <p className="text-xs text-muted-foreground">Cloud development environments in GitHub.</p>
                </a>
                <a
                  href="https://coder.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-card border border-border hover:border-accent/40 transition-colors group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-semibold text-foreground">Coder</h4>
                    <ExternalLink size={14} className="text-muted-foreground group-hover:text-accent transition-colors" />
                  </div>
                  <p className="text-xs text-muted-foreground">Self-hosted cloud development environments.</p>
                </a>
                <a
                  href="https://containers.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-card border border-border hover:border-accent/40 transition-colors group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-semibold text-foreground">Dev Containers</h4>
                    <ExternalLink size={14} className="text-muted-foreground group-hover:text-accent transition-colors" />
                  </div>
                  <p className="text-xs text-muted-foreground">Open standard for defining dev environments as code.</p>
                </a>
                <a
                  href="https://www.jetify.com/devbox"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-card border border-border hover:border-accent/40 transition-colors group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-semibold text-foreground">Devbox</h4>
                    <ExternalLink size={14} className="text-muted-foreground group-hover:text-accent transition-colors" />
                  </div>
                  <p className="text-xs text-muted-foreground">Portable, isolated dev environments with Nix.</p>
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
                    href="https://coder.com/docs"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
                  >
                    <ExternalLink size={13} />
                    Coder Documentation
                  </a>
                </li>
                <li>
                  <a
                    href="https://docs.github.com/en/codespaces"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
                  >
                    <ExternalLink size={13} />
                    GitHub Codespaces Documentation
                  </a>
                </li>
                <li>
                  <a
                    href="https://containers.dev/overview"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
                  >
                    <ExternalLink size={13} />
                    Dev Containers Overview
                  </a>
                </li>
              </ul>
            </section>

            <DayExtra day={65} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Measure your current time-to-first-commit for new developers. Identify the biggest bottlenecks and create a plan to reduce it by 50%.
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link
              to="/100-days/day/64"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft size={16} />
              Day 64
            </Link>
            <Link
              to="/100-days/day/66"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Day 66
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