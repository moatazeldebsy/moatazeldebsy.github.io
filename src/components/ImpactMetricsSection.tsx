import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { CalendarDays, Network, Users, Rocket } from "lucide-react";

const metrics = [
  {
    icon: Network,
    value: "~25",
    label: "Engineering teams supported",
    detail: "Through enablement and operational excellence work at Aviv Group",
  },
  {
    icon: Users,
    value: "~10",
    label: "Engineers led",
    detail: "In two platform teams across Germany and France",
  },
  {
    icon: CalendarDays,
    value: "15+",
    label: "Years in software engineering",
    detail: "From software development and testing to engineering leadership",
  },
  {
    icon: Rocket,
    value: "60",
    label: "Platform templates shipped",
    detail: "In an open-source Internal Developer Platform used as a reference",
  },
];

export default function ImpactMetricsSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="impact" className="py-16 md:py-20 section-padding border-b border-border">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {metrics.map((metric, i) => (
            <div
              key={metric.label}
              className={`rounded-xl border border-border bg-card p-6 ${
                isVisible ? "animate-fade-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${0.1 + i * 0.1}s` }}
            >
              <metric.icon size={20} className="text-accent mb-3" />
              <p className="text-3xl font-bold text-foreground mb-1">{metric.value}</p>
              <p className="text-sm font-medium text-foreground mb-1">{metric.label}</p>
              <p className="text-xs text-muted-foreground leading-relaxed">{metric.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
