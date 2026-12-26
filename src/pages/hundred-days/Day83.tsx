import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, ExternalLink } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const elements = [
  { title: "Champion Charter", desc: "A written agreement: what champions do (give feedback, run training, file issues), the time commitment (e.g. 4h/week protected), and what they get back (recognition, budget, career signal)." },
  { title: "Selection & Onboarding", desc: "Champions self-nominate or are nominated by their teams. Onboard with a 1-day platform deep-dive and a private channel for direct access to the platform team." },
  { title: "Recognition & Rewards", desc: "Quarterly shout-outs, contribution badges in Backstage, conference tickets, or 'Platform Champion' as a promotion criterion. Without recognition, the network dies in 6 months." },
  { title: "Two-Way Feedback Loops", desc: "Monthly champion calls to surface friction. Champions are your earliest warning system for bad UX, broken docs, or missing features." },
];

const practices = [
  "Aim for 1 champion per 10–15 developers — enough coverage without burning anyone out.",
  "Give champions early access to new platform features so they can pre-empt their team's questions.",
  "Run a quarterly 'champion summit' (in-person or virtual) — it builds identity and cross-team relationships.",
  "Track champion-driven metrics: PRs to platform repos, internal docs written, training sessions delivered.",
  "When a champion leaves the program, exit-interview them — the reasons are usually a goldmine.",
];

const resources = [
  { label: "Platform Engineering Maturity Model (CNCF)", url: "https://tag-app-delivery.cncf.io/whitepapers/platform-eng-maturity-model/" },
  { label: "Spotify Engineering Blog", url: "https://engineering.atspotify.com" },
  { label: "Team Topologies", url: "https://teamtopologies.com" },
];

export default function Day83() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-xs text-muted-foreground">Day 83 of 100</span>
        </div>
      </header>

      <article className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Day 83 · Scaling & Culture
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            Platform Champion Network
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            A 5-person platform team can't support 500 developers alone. A champion network gives you eyes, ears, and advocates inside every team — the highest-leverage move you can make in year one.
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Building Blocks</h2>
              <div className="space-y-3">
                {elements.map((e) => (
                  <div key={e.title} className="p-4 rounded-xl bg-card border border-border">
                    <h4 className="text-sm font-semibold text-foreground mb-1">{e.title}</h4>
                    <p className="text-sm text-muted-foreground">{e.desc}</p>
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

            <DayExtra day={83} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Draft a one-page Platform Champion charter: what they do, time commitment, and what they get back. Share it with 3 trusted devs from different teams and ask if they'd opt in.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/82" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 82
            </Link>
            <Link to="/100-days/day/84" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 84 <ArrowRight size={16} />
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
