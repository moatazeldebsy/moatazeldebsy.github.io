import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, Wrench, ExternalLink } from "lucide-react";

export default function Day43() {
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
          <span className="text-xs text-muted-foreground">Day 43 of 100</span>
        </div>
      </header>

      {/* Content */}
      <article className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Day 43 · Infrastructure as Code
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            Pulumi & Programming Languages for IaC
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Use real programming languages instead of DSLs for infrastructure.
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Key Concepts</h2>
              <div className="grid gap-3">
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">Familiar Languages</h4>
                  <p className="text-sm text-muted-foreground">Write infrastructure code in TypeScript, Python, Go, or C# — languages your team already knows.</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">Real Testing</h4>
                  <p className="text-sm text-muted-foreground">Use standard testing frameworks (Jest, pytest, Go test) to test infrastructure code.</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">IDE Support</h4>
                  <p className="text-sm text-muted-foreground">Get autocompletion, type checking, and refactoring tools for infrastructure code.</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">Abstraction Power</h4>
                  <p className="text-sm text-muted-foreground">Use loops, conditionals, functions, and classes to reduce repetition.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Patterns & Practices</h2>
              <div className="grid gap-3">
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">Component Resources</h4>
                  <p className="text-sm text-muted-foreground">Create reusable infrastructure components as classes or functions.</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">Stack References</h4>
                  <p className="text-sm text-muted-foreground">Share outputs between Pulumi stacks for cross-project dependencies.</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">Dynamic Providers</h4>
                  <p className="text-sm text-muted-foreground">Create custom providers for internal services or unsupported APIs.</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">Policy as Code</h4>
                  <p className="text-sm text-muted-foreground">Write infrastructure policies using CrossGuard with real programming languages.</p>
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
                  href="https://www.pulumi.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-card border border-border hover:border-accent/40 transition-colors group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-semibold text-foreground">Pulumi</h4>
                    <ExternalLink size={14} className="text-muted-foreground group-hover:text-accent transition-colors" />
                  </div>
                  <p className="text-xs text-muted-foreground">Infrastructure as code using Python, TypeScript, Go, C#, and more.</p>
                </a>
                <a
                  href="https://developer.hashicorp.com/terraform/cdktf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-card border border-border hover:border-accent/40 transition-colors group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-semibold text-foreground">CDKTF</h4>
                    <ExternalLink size={14} className="text-muted-foreground group-hover:text-accent transition-colors" />
                  </div>
                  <p className="text-xs text-muted-foreground">Use CDK constructs to generate Terraform configurations.</p>
                </a>
                <a
                  href="https://aws.amazon.com/cdk/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-card border border-border hover:border-accent/40 transition-colors group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-semibold text-foreground">AWS CDK</h4>
                    <ExternalLink size={14} className="text-muted-foreground group-hover:text-accent transition-colors" />
                  </div>
                  <p className="text-xs text-muted-foreground">Define AWS infrastructure using TypeScript, Python, Java, or C#.</p>
                </a>
                <a
                  href="https://github.com/winglang/wing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-card border border-border hover:border-accent/40 transition-colors group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-semibold text-foreground">Winglang</h4>
                    <ExternalLink size={14} className="text-muted-foreground group-hover:text-accent transition-colors" />
                  </div>
                  <p className="text-xs text-muted-foreground">Cloud-oriented programming language for infrastructure and runtime.</p>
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
                    href="https://www.pulumi.com/docs/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
                  >
                    <ExternalLink size={13} />
                    Pulumi Documentation
                  </a>
                </li>
                <li>
                  <a
                    href="https://developer.hashicorp.com/terraform/cdktf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
                  >
                    <ExternalLink size={13} />
                    CDKTF Documentation
                  </a>
                </li>
                <li>
                  <a
                    href="https://docs.aws.amazon.com/cdk/v2/guide/home.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
                  >
                    <ExternalLink size={13} />
                    AWS CDK Documentation
                  </a>
                </li>
              </ul>
            </section>

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Take a Terraform configuration you&#39;ve written and rewrite it in Pulumi using TypeScript or Python. Compare the developer experience and testability.
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link
              to="/100-days/day/42"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft size={16} />
              Day 42
            </Link>
            <Link
              to="/100-days/day/44"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Day 44
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </article>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 border-t border-border">
        <div className="max-w-3xl mx-auto text-center">
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            ← Back to moataz.dev
          </Link>
        </div>
      </footer>
    </div>
  );
}