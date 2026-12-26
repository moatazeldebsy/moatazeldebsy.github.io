import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, Wrench, ExternalLink } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

export default function Day81() {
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
          <span className="text-xs text-muted-foreground">Day 81 of 100</span>
        </div>
      </header>

      {/* Content */}
      <article className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Day 81 · Scaling & Culture
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            Scaling Platform Teams
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Grow your platform team without losing agility or developer trust.
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Key Concepts</h2>
              <div className="grid gap-3">
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">Domain Ownership</h4>
                  <p className="text-sm text-muted-foreground">Split platform teams by domain — CI/CD, infrastructure, developer portal, observability.</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">Team APIs</h4>
                  <p className="text-sm text-muted-foreground">Define clear interfaces between platform sub-teams.</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">Autonomy with Alignment</h4>
                  <p className="text-sm text-muted-foreground">Sub-teams operate independently but align on shared principles and roadmap.</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">Hire for Empathy</h4>
                  <p className="text-sm text-muted-foreground">Platform engineers must care about developer experience, not just technology.</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Patterns & Practices</h2>
              <div className="grid gap-3">
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">Platform of Platforms</h4>
                  <p className="text-sm text-muted-foreground">Multiple specialized platform teams supporting different capabilities.</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">Embedded Platform Engineers</h4>
                  <p className="text-sm text-muted-foreground">Temporarily embed platform engineers in product teams to understand needs.</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">Rotation Programs</h4>
                  <p className="text-sm text-muted-foreground">Rotate product engineers through the platform team for perspective.</p>
                </div>
                <div className="p-4 rounded-xl bg-secondary/50 border border-border">
                  <h4 className="text-sm font-semibold text-foreground mb-1">Federated Contributions</h4>
                  <p className="text-sm text-muted-foreground">Enable product teams to contribute to the platform with review and guidance.</p>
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
                  href="https://teamtopologies.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-card border border-border hover:border-accent/40 transition-colors group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-semibold text-foreground">Team Topologies</h4>
                    <ExternalLink size={14} className="text-muted-foreground group-hover:text-accent transition-colors" />
                  </div>
                  <p className="text-xs text-muted-foreground">Framework for team design and interaction.</p>
                </a>
                <a
                  href="https://backstage.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-4 rounded-xl bg-card border border-border hover:border-accent/40 transition-colors group"
                >
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-sm font-semibold text-foreground">Backstage</h4>
                    <ExternalLink size={14} className="text-muted-foreground group-hover:text-accent transition-colors" />
                  </div>
                  <p className="text-xs text-muted-foreground">Developer portal for unifying platform capabilities.</p>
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
                    href="https://teamtopologies.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
                  >
                    <ExternalLink size={13} />
                    Team Topologies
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
                    Platform Engineering at Scale
                  </a>
                </li>
              </ul>
            </section>

            <DayExtra day={81} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Map your current platform team structure. Identify bottlenecks and plan how you would split into domain-focused sub-teams as you scale.
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link
              to="/100-days/day/80"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft size={16} />
              Day 80
            </Link>
            <Link
              to="/100-days/day/82"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Day 82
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