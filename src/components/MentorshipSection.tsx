import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { Users, Target, LayoutDashboard, Workflow, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Users,
    title: "1:1 Engineering Mentorship",
    description:
      "Personalized guidance for engineers and managers looking to level up in platform engineering, DevEx, or quality engineering leadership.",
  },
  {
    icon: Target,
    title: "Team & Leadership Coaching",
    description:
      "Helping engineering managers build high-performing teams, establish feedback culture, and navigate organizational challenges.",
  },
  {
    icon: LayoutDashboard,
    title: "Platform & DevEx Strategy",
    description:
      "Advisory on Internal Developer Platforms, golden paths, developer productivity tooling, and building a culture of developer experience.",
  },
  {
    icon: Workflow,
    title: "Quality & CI/CD Reviews",
    description:
      "Assess your test automation strategy, CI/CD pipelines, and quality gates. Get actionable recommendations to ship faster with confidence.",
  },
];

export default function MentorshipSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="mentorship" className="py-24 md:py-32 section-padding bg-section-alt">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <p
          className={`text-sm font-medium tracking-widest uppercase text-accent mb-3 ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
        >
          Mentorship & Consultation
        </p>
        <h2
          className={`text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
          style={{ animationDelay: "0.1s" }}
        >
          Let me help you grow
        </h2>
        <p
          className={`text-muted-foreground max-w-2xl mb-14 leading-relaxed ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
          style={{ animationDelay: "0.15s" }}
        >
          Drawing from 15+ years in software engineering and leadership, I offer
          mentorship and consultation to individuals and teams looking to level
          up their engineering practices.
        </p>

        <div className="grid sm:grid-cols-2 gap-6 mb-14">
          {services.map((service, i) => (
            <div
              key={service.title}
              className={`group p-7 rounded-2xl bg-card border border-border hover:border-accent/40 transition-all duration-300 hover:shadow-lg hover:shadow-accent/5 ${
                isVisible ? "animate-fade-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${0.2 + i * 0.1}s` }}
            >
              <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center mb-5 group-hover:bg-accent/20 transition-colors">
                <service.icon size={22} className="text-accent" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          className={`flex flex-col sm:flex-row items-start sm:items-center gap-5 p-8 rounded-2xl bg-card border border-border ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
          style={{ animationDelay: "0.6s" }}
        >
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground mb-1">
              Interested in working together?
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Whether you need a one-time consultation or ongoing mentorship,
              let's chat about how I can help.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-accent text-accent-foreground font-medium text-sm hover:opacity-90 active:scale-[0.97] transition-all shadow-lg shadow-accent/20 shrink-0"
          >
            Get in Touch
            <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
