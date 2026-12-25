import { Link } from "react-router-dom";
import { ArrowRight, Cloud, GitBranch, Activity, Sparkles } from "lucide-react";

const highlights = [
  { icon: GitBranch, text: "Golden GitOps pipelines" },
  { icon: Cloud, text: "Terraform AWS baseline" },
  { icon: Activity, text: "Observability by default" },
];

export default function PlatformHighlightSection() {
  return (
    <section id="platform" className="py-12 md:py-16 px-4 sm:px-6 bg-section-alt">
      <div className="max-w-5xl mx-auto">
        <div className="rounded-3xl border border-border bg-card p-8 md:p-12 relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-accent/10 blur-3xl pointer-events-none" />
          <div className="relative">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-accent/10 text-accent mb-5">
              <Sparkles size={12} /> Open Source
            </span>
            <h2 className="text-2xl md:text-4xl font-bold text-foreground mb-4 max-w-2xl">
              An Internal Developer Platform — built in public
            </h2>
            <p className="text-muted-foreground max-w-2xl mb-8 leading-relaxed">
              An opinionated IDP starter with golden paths, pre-wired observability
              and reusable Terraform — so teams ship services in hours, not weeks.
            </p>

            <ul className="grid sm:grid-cols-3 gap-3 mb-8">
              {highlights.map(({ icon: Icon, text }) => (
                <li key={text} className="flex items-center gap-2 text-sm text-foreground">
                  <Icon size={16} className="text-accent shrink-0" />
                  {text}
                </li>
              ))}
            </ul>

            <Link
              to="/platform"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent text-accent-foreground font-medium hover:opacity-90 transition-opacity"
            >
              Explore the platform <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
