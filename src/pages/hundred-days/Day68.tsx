import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, ExternalLink } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const phases = [
  { phase: "Crawl (Weeks 1–4)", desc: "Pilot with 1–2 willing teams. Set up Copilot Business, baseline metrics (PR cycle time, lines reviewed, satisfaction). Document early wins and friction." },
  { phase: "Walk (Months 2–4)", desc: "Expand to 5–10 teams. Publish a usage policy (what code can/can't be sent to Copilot, IP guardrails, license filtering). Run weekly office hours." },
  { phase: "Run (Month 5+)", desc: "Org-wide rollout with self-service onboarding via your IDP. Continuous measurement — track DORA delta, satisfaction, and license utilization. Decommission unused seats quarterly." },
];

const guardrails = [
  "License & IP policy: block Copilot suggestions that match public code; document what code may not be sent to LLMs.",
  "Security review: scan AI-generated code with the same SAST/SCA tools you use for human code — never trust by default.",
  "Prompt hygiene training: give devs a 30-min onboarding on writing good prompts and verifying suggestions.",
  "Measurement plan: baseline DORA metrics + a satisfaction survey before rollout — without baseline, you can't prove ROI.",
  "Opt-out path: respect teams that decline. Mandates kill adoption of every dev tool.",
];

const resources = [
  { label: "GitHub Trust Center", url: "https://github.com/trust-center" },
  { label: "Copilot Business Docs", url: "https://docs.github.com/en/copilot" },
  { label: "Measuring Copilot Impact (GitHub)", url: "https://github.blog/news-insights/research/research-quantifying-github-copilots-impact-on-developer-productivity-and-happiness/" },
  { label: "Cursor", url: "https://cursor.com" },
];

export default function Day68() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-xs text-muted-foreground">Day 68 of 100</span>
        </div>
      </header>

      <article className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Day 68 · Developer Productivity
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            Copilot Org-Wide Rollout (Crawl → Walk → Run)
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            Buying Copilot licenses is easy. Driving real adoption — with measured impact, security guardrails, and developer trust — is the hard part. Here's the rollout playbook.
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">The 3-Phase Rollout</h2>
              <div className="space-y-3">
                {phases.map((p) => (
                  <div key={p.phase} className="p-4 rounded-xl bg-card border border-border">
                    <h4 className="text-sm font-semibold text-foreground mb-1">{p.phase}</h4>
                    <p className="text-sm text-muted-foreground">{p.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Guardrails Before You Roll Out</h2>
              <ul className="space-y-2">
                {guardrails.map((g, i) => (
                  <li key={i} className="flex items-start gap-3 text-muted-foreground">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-accent/10 text-accent font-bold text-xs flex items-center justify-center mt-0.5">{i + 1}</span>
                    <span className="text-sm">{g}</span>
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

            <DayExtra day={68} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Define your Copilot baseline metrics today: median PR cycle time, deployment frequency, and a 5-question developer satisfaction score. Without these numbers before rollout, you'll never prove the impact afterwards.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/67" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 67
            </Link>
            <Link to="/100-days/day/69" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 69 <ArrowRight size={16} />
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
