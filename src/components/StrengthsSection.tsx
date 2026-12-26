import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const strengths = [
  {
    value: "~25",
    detail: "engineering teams supported",
    title: "Platform leader",
    text: "I build self-service tools and golden paths, and lead the teams behind them.",
    link: "See my experience",
    to: "/#experience",
  },
  {
    value: "4",
    detail: "courses on Test Automation University",
    title: "Quality engineer",
    text: "I put testing and quality gates into the delivery pipeline, from mobile apps to APIs.",
    link: "See how I approach quality",
    to: "/qa",
  },
  {
    value: "200",
    detail: "free lessons published",
    title: "Speaker and teacher",
    text: "I share what I learn on stage, in the Mobile DevOps Playbook and in free courses.",
    link: "Watch my talks",
    to: "/#speaking",
  },
];

export default function StrengthsSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="strengths" className="py-12 md:py-16 section-padding bg-section-alt">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <h2 className={`text-3xl md:text-4xl font-bold text-foreground mb-10 leading-tight ${isVisible ? "animate-fade-up" : "opacity-0"}`}>
          What I bring to a team
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {strengths.map((item, i) => (
            <div
              key={item.title}
              className={`flex flex-col rounded-2xl border border-border bg-card p-7 ${isVisible ? "animate-fade-up" : "opacity-0"}`}
              style={{ animationDelay: `${0.1 + i * 0.1}s` }}
            >
              <p className="text-4xl font-bold tracking-tight text-accent">{item.value}</p>
              <p className="text-sm text-muted-foreground mb-5">{item.detail}</p>
              <h3 className="text-lg font-semibold text-foreground mb-2">{item.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-5">{item.text}</p>
              <Link to={item.to} className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline underline-offset-4">
                {item.link} <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
