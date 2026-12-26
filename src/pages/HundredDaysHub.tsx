import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Rocket, FlaskConical, Handshake, Sparkles, Users } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { TaughtBy } from "@/components/AuthorNote";
import NewsletterSignup from "@/components/NewsletterSignup";
import { SHOW_SUBSTACK_CTA } from "@/lib/featureFlags";
import { AVAILABLE_DAYS } from "@/components/hundred-days/DayCard";
import { AI_AVAILABLE_DAYS } from "@/data/hundredDaysAiData";
import { EM_AVAILABLE_DAYS } from "@/data/hundredDaysEmData";
import { FDE_AVAILABLE_DAYS } from "@/data/hundredDaysFdeData";
import { QA_AVAILABLE_DAYS } from "@/data/hundredDaysQaData";

const tracks = [
  {
    to: "/100-days/platform",
    icon: Rocket,
    title: "Platform Engineering & DevEx",
    description: "Build world-class internal developer platforms — from foundations, golden paths and IaC to observability, AI platforms and platform leadership.",
    published: AVAILABLE_DAYS.length,
  },
  {
    to: "/100-days/qa",
    icon: FlaskConical,
    title: "Quality Engineering & Test Automation",
    description: "From QA foundations to quality leadership — test strategy, UI and API automation, contract testing, mobile, performance, security and AI in testing.",
    published: QA_AVAILABLE_DAYS.length,
  },
  {
    to: "/100-days/ai",
    icon: Sparkles,
    title: "AI Engineering",
    description: "Build reliable software with AI models — prompts, RAG, tools and MCP, agents, evals, security and running AI in production.",
    published: AI_AVAILABLE_DAYS.length,
  },
  {
    to: "/100-days/fde",
    icon: Handshake,
    title: "Forward Deployed Engineering",
    description: "Make software succeed at the customer — discovery, scoping, integrations, AI deployments, security, adoption and feedback to the product.",
    published: FDE_AVAILABLE_DAYS.length,
  },
  {
    to: "/100-days/em",
    icon: Users,
    title: "Engineering Management",
    description: "Lead people and deliver through a team — 1:1s, feedback, growth, hiring, planning, technical leadership and leading through change.",
    published: EM_AVAILABLE_DAYS.length,
  },
];

export default function HundredDaysHub() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Home
          </Link>
        </div>
      </header>

      <section className="py-16 md:py-24 px-4 sm:px-6 bg-gradient-to-b from-accent/5 to-background">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Free 100-Day Guided Journeys
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 leading-tight">100 Days</h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Five structured, hands-on tracks. Pick one and learn a little every day.
          </p>
          <TaughtBy />
        </div>
      </section>

      <section className="pb-16 md:pb-24 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-6">
          {tracks.map((t) => (
            <Link
              key={t.to}
              to={t.to}
              className="group md:last:odd:col-span-2 p-8 rounded-2xl bg-card border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5 flex flex-col"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-6">
                <t.icon size={24} className="text-accent" />
              </div>
              <p className="text-xs font-medium tracking-widest uppercase text-accent mb-2">100 Days of</p>
              <h2 className="text-2xl font-bold text-foreground mb-3">{t.title}</h2>
              <p className="text-sm text-muted-foreground leading-relaxed mb-6 flex-1">{t.description}</p>
              <Progress value={t.published} className="h-2 mb-2" />
              <p className="text-xs text-muted-foreground mb-6">
                <span className="font-semibold text-accent">{t.published}</span> of 100 days published · 10 phases
              </p>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-accent">
                Start the track <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      {SHOW_SUBSTACK_CTA && (
        <section className="py-16 md:py-20 px-4 sm:px-6 bg-section-alt">
          <div className="max-w-3xl mx-auto">
            <NewsletterSignup isVisible={true} />
          </div>
        </section>
      )}
    </div>
  );
}
