import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Rocket, Users } from "lucide-react";
import { Accordion } from "@/components/ui/accordion";
import { Progress } from "@/components/ui/progress";
import { TaughtBy } from "@/components/AuthorNote";
import PhaseSection from "@/components/hundred-days/PhaseSection";
import CapabilityMap from "@/components/hundred-days/CapabilityMap";
import NewsletterSignup from "@/components/NewsletterSignup";
import { SHOW_SUBSTACK_CTA } from "@/lib/featureFlags";
import { phases } from "@/data/hundredDaysData";
import { AVAILABLE_DAYS } from "@/components/hundred-days/DayCard";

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
          <TaughtBy />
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
            ← Back to homepage
          </Link>
        </div>
      </footer>
    </div>
  );
}
