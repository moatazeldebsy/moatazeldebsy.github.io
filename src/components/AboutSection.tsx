import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { Layers, Gauge, ShieldCheck, Cpu, Heart, Rocket, Lightbulb, Users } from "lucide-react";

const domains = [
  {
    icon: Layers,
    title: "Platform Engineering & IDP",
    description:
      "Built an Internal Developer Platform (IDP) with self-service infrastructure, reducing deployment lead time by ~30%. Terraform, Kubernetes, and golden paths at scale.",
  },
  {
    icon: Gauge,
    title: "Developer Experience (DevEx)",
    description:
      "Led adoption of AI-assisted development with GitHub Copilot and Agentic AI across engineering teams, boosting developer productivity and cutting onboarding time.",
  },
  {
    icon: ShieldCheck,
    title: "CI/CD & Quality Engineering",
    description:
      "Reduced production defects by ~30% through automated CI/CD pipelines, shift-left testing strategies, and scalable automation frameworks (Espresso, XCUITest, Appium).",
  },
  {
    icon: Cpu,
    title: "SRE & Observability",
    description:
      "Improved MTTR and system reliability for apps serving millions of daily users. Observability-driven testing, incident management, and production monitoring at scale.",
  },
];

const values = [
  {
    icon: Heart,
    title: "People First",
    description:
      "Great engineering starts with empowered people. I invest in mentorship, psychological safety, and creating environments where teams thrive.",
  },
  {
    icon: Rocket,
    title: "Relentless Improvement",
    description:
      "Continuously raising the bar — in code quality, developer workflows, and team processes. Small improvements compound into transformational change.",
  },
  {
    icon: Lightbulb,
    title: "Pragmatic Innovation",
    description:
      "Adopting new technologies with purpose, not hype. Every tool and practice must earn its place by solving real problems.",
  },
  {
    icon: Users,
    title: "Collaborative Leadership",
    description:
      "Breaking silos between dev, QA, and ops. Building shared ownership cultures where everyone contributes to reliability and quality.",
  },
];

export default function AboutSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="py-24 md:py-32 section-padding bg-background">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <p
          className={`text-sm font-medium tracking-widest uppercase text-accent mb-3 ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
        >
          What I Do
        </p>
        <h2
          className={`text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
          style={{ animationDelay: "0.1s" }}
        >
          Engineering leadership across
          <br className="hidden md:block" /> four critical domains
        </h2>
        <p
          className={`text-muted-foreground max-w-2xl mb-16 leading-relaxed ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
          style={{ animationDelay: "0.2s" }}
        >
          15+ years building teams and systems that make developers more productive, software more reliable, and organizations more effective.
        </p>

        <div className="grid sm:grid-cols-2 gap-6 mb-20">
          {domains.map((domain, i) => (
            <div
              key={domain.title}
              className={`group p-8 rounded-2xl bg-card border border-border hover:border-accent/40 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5 ${
                isVisible ? "animate-fade-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${0.3 + i * 0.1}s` }}
            >
              <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                <domain.icon size={22} className="text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {domain.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {domain.description}
              </p>
            </div>
          ))}
        </div>

        {/* Values / Philosophy */}
        <p
          className={`text-sm font-medium tracking-widest uppercase text-accent mb-3 ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
          style={{ animationDelay: "0.7s" }}
        >
          My Philosophy
        </p>
        <h3
          className={`text-2xl md:text-3xl font-bold text-foreground mb-12 leading-tight ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
          style={{ animationDelay: "0.75s" }}
        >
          Values that drive everything I build
        </h3>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {values.map((value, i) => (
            <div
              key={value.title}
              className={`group relative p-6 rounded-xl border border-border bg-surface-warm hover:border-accent/40 transition-all duration-300 hover:shadow-md hover:shadow-accent/5 text-center ${
                isVisible ? "animate-fade-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${0.8 + i * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4 group-hover:bg-accent/20 group-hover:scale-110 transition-all duration-300">
                <value.icon size={22} className="text-accent" />
              </div>
              <h4 className="font-semibold text-foreground mb-2">{value.title}</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}