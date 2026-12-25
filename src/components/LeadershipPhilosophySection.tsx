import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { Compass } from "lucide-react";

const principles = [
  "Engineers do their best work when they own problems, not just tasks.",
  "Great teams rely on trust, not process.",
  "Managers should coach decision-making, not make decisions.",
  "High standards come from clear feedback and strong context, not control.",
  "The role of leadership is to remove friction and increase leverage, not add coordination overhead.",
];

export default function LeadershipPhilosophySection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="leadership-philosophy" className="py-24 md:py-32 section-padding bg-section-alt">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <p
          className={`text-sm font-medium tracking-widest uppercase text-accent mb-3 ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
        >
          How I Lead
        </p>
        <h2
          className={`text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
          style={{ animationDelay: "0.1s" }}
        >
          Engineering Leadership Philosophy
        </h2>
        <p
          className={`text-muted-foreground max-w-2xl mb-12 leading-relaxed ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
          style={{ animationDelay: "0.2s" }}
        >
          Beliefs that guide how I build teams, coach engineers, and design the systems we work in.
        </p>

        <ol className="grid gap-4">
          {principles.map((p, i) => (
            <li
              key={p}
              className={`group flex gap-5 p-6 rounded-2xl bg-card border border-border hover:border-accent/40 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5 ${
                isVisible ? "animate-fade-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${0.3 + i * 0.08}s` }}
            >
              <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                <Compass size={20} className="text-accent" />
              </div>
              <div className="flex-1">
                <div className="text-xs font-semibold tracking-widest text-accent/80 mb-1">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <p className="text-base md:text-lg text-foreground leading-relaxed">{p}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
