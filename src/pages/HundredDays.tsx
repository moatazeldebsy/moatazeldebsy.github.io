import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Rocket, BookOpen, Users, Sparkles } from "lucide-react";
import { Accordion } from "@/components/ui/accordion";
import { Progress } from "@/components/ui/progress";
import PhaseSection from "@/components/hundred-days/PhaseSection";
import CapabilityMap from "@/components/hundred-days/CapabilityMap";
import NewsletterSignup from "@/components/NewsletterSignup";
import { SHOW_SUBSTACK_CTA } from "@/lib/featureFlags";
import { phases } from "@/data/hundredDaysData";
import { AVAILABLE_DAYS } from "@/components/hundred-days/DayCard";

const premiumExtras = [
  {
    icon: BookOpen,
    title: "Platform Engineering Starter Kit",
    description: "Templates, checklists, architecture diagrams, and decision frameworks to kickstart your platform journey.",
    cta: "Coming Soon",
  },
  {
    icon: Sparkles,
    title: "Premium Workshop Videos",
    description: "Deep-dive video workshops on advanced topics like IDP design, golden paths, and platform metrics.",
    cta: "Coming Soon",
  },
];

export default function HundredDays() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link
            to="/100-days"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={16} />
            All 100 Days tracks
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="py-16 md:py-24 px-4 sm:px-6 bg-gradient-to-b from-accent/5 to-background">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            <Rocket size={16} />
            Free 100-Day Guided Journey
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 leading-tight">
            100 Days of Platform Engineering & DevEx
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
            A structured, hands-on curriculum to master Platform Engineering and Developer Experience — from foundations to advanced patterns. Tools, processes, tips, and resources for every step.
          </p>
          <div className="max-w-md mx-auto mb-4">
            <Progress value={(AVAILABLE_DAYS.length / 100) * 100} className="h-2" />
          </div>
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-accent">{AVAILABLE_DAYS.length}</span> of 100 days published · 10 Phases · Everything you need to build world-class developer platforms
          </p>
        </div>
      </section>

      {/* Capability Map */}
      <CapabilityMap />

      {/* Phases */}
      <section className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">The Curriculum</h2>
          <Accordion type="multiple" className="space-y-0">
            {phases.map((phase) => (
              <PhaseSection key={phase.id} phase={phase} />
            ))}
          </Accordion>
        </div>
      </section>

      {/* Premium Extras */}
      <section className="py-16 md:py-20 px-4 sm:px-6 bg-section-alt">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm font-medium tracking-widest uppercase text-accent mb-3">
            Premium Extras
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Level up even faster
          </h2>
          <p className="text-muted-foreground max-w-2xl mb-10 leading-relaxed">
            The 100-day curriculum is completely free. For those who want to go deeper, these premium resources are designed to accelerate your journey.
          </p>
          <div className="grid sm:grid-cols-3 gap-6">
            {premiumExtras.map((extra) => (
              <div
                key={extra.title}
                className="p-6 rounded-2xl bg-card border border-border hover:border-accent/40 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5 flex flex-col"
              >
                <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center mb-5">
                  <extra.icon size={22} className="text-accent" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">{extra.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">
                  {extra.description}
                </p>
                <span className="text-sm font-medium text-muted-foreground">{extra.cta}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      {SHOW_SUBSTACK_CTA && (
        <section className="py-16 md:py-20 px-4 sm:px-6">
          <div className="max-w-3xl mx-auto">
            <NewsletterSignup isVisible={true} />
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 border-t border-border">
        <div className="max-w-5xl mx-auto text-center">
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            ← Back to moataz.dev
          </Link>
        </div>
      </footer>
    </div>
  );
}
