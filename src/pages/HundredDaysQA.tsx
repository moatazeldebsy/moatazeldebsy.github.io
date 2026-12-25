import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, FlaskConical } from "lucide-react";
import { Accordion } from "@/components/ui/accordion";
import { Progress } from "@/components/ui/progress";
import PhaseSection from "@/components/hundred-days/PhaseSection";
import NewsletterSignup from "@/components/NewsletterSignup";
import { SHOW_SUBSTACK_CTA } from "@/lib/featureFlags";
import { qaPhases, QA_AVAILABLE_DAYS } from "@/data/hundredDaysQaData";

export default function HundredDaysQA() {
  useEffect(() => {
    document.title = "100 Days of Quality Engineering & Test Automation | Moataz Eldebsy";
    document.querySelector('meta[name="description"]')?.setAttribute(
      "content",
      "A free 100-day curriculum for Quality Engineering: test strategy, automation, API & contract testing, mobile, performance, security, AI in testing and quality leadership."
    );
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4">
          <Link to="/100-days" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> All 100 Days tracks
          </Link>
        </div>
      </header>

      <section className="py-16 md:py-24 px-4 sm:px-6 bg-gradient-to-b from-accent/5 to-background">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            <FlaskConical size={16} /> Free 100-Day Guided Journey
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4 leading-tight">
            100 Days of Quality Engineering & Test Automation
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
            A structured, hands-on path from QA foundations to quality leadership — test strategy, UI and API automation, contract testing, mobile, performance, security, accessibility and AI in testing.
          </p>
          <div className="max-w-md mx-auto mb-4">
            <Progress value={QA_AVAILABLE_DAYS.length} className="h-2" />
          </div>
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-accent">{QA_AVAILABLE_DAYS.length}</span> of 100 days published · 10 Phases · New lessons added regularly
          </p>
        </div>
      </section>

      <section className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-8">The Curriculum</h2>
          <Accordion type="multiple" defaultValue={[qaPhases[0].id]}>
            {qaPhases.map((phase) => (
              <PhaseSection key={phase.id} phase={phase} basePath="/100-days/qa" availableDays={QA_AVAILABLE_DAYS} />
            ))}
          </Accordion>
        </div>
      </section>

      {SHOW_SUBSTACK_CTA && (
        <section className="py-16 md:py-20 px-4 sm:px-6 bg-section-alt">
          <div className="max-w-3xl mx-auto">
            <NewsletterSignup isVisible={true} />
          </div>
        </section>
      )}

      <footer className="py-8 px-4 sm:px-6 border-t border-border">
        <div className="max-w-5xl mx-auto text-center">
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">← Back to home</Link>
        </div>
      </footer>
    </div>
  );
}
