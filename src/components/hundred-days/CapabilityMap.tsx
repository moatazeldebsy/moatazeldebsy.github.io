import { Target, Layers, Wrench } from "lucide-react";
import {
  capabilityPillars,
  operatingModel,
  platformInterfaces,
  infrastructureStack,
} from "@/data/capabilityMapData";

// Static mapping of Tailwind classes per pillar color so they survive purge.
const colorClasses: Record<
  string,
  { iconBg: string; iconText: string; border: string; ring: string; numberText: string }
> = {
  sky: {
    iconBg: "bg-sky-500/10",
    iconText: "text-sky-500",
    border: "hover:border-sky-500/40",
    ring: "group-hover:ring-sky-500/20",
    numberText: "text-sky-500",
  },
  emerald: {
    iconBg: "bg-emerald-500/10",
    iconText: "text-emerald-500",
    border: "hover:border-emerald-500/40",
    ring: "group-hover:ring-emerald-500/20",
    numberText: "text-emerald-500",
  },
  teal: {
    iconBg: "bg-teal-500/10",
    iconText: "text-teal-500",
    border: "hover:border-teal-500/40",
    ring: "group-hover:ring-teal-500/20",
    numberText: "text-teal-500",
  },
  rose: {
    iconBg: "bg-rose-500/10",
    iconText: "text-rose-500",
    border: "hover:border-rose-500/40",
    ring: "group-hover:ring-rose-500/20",
    numberText: "text-rose-500",
  },
  amber: {
    iconBg: "bg-amber-500/10",
    iconText: "text-amber-500",
    border: "hover:border-amber-500/40",
    ring: "group-hover:ring-amber-500/20",
    numberText: "text-amber-500",
  },
  violet: {
    iconBg: "bg-violet-500/10",
    iconText: "text-violet-500",
    border: "hover:border-violet-500/40",
    ring: "group-hover:ring-violet-500/20",
    numberText: "text-violet-500",
  },
  fuchsia: {
    iconBg: "bg-fuchsia-500/10",
    iconText: "text-fuchsia-500",
    border: "hover:border-fuchsia-500/40",
    ring: "group-hover:ring-fuchsia-500/20",
    numberText: "text-fuchsia-500",
  },
};

export default function CapabilityMap() {
  return (
    <section className="py-16 md:py-20 px-4 sm:px-6 bg-section-alt">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 md:mb-14">
          <p className="text-sm font-medium tracking-widest uppercase text-accent mb-3">
            Capability Map
          </p>
          <h2 className="text-2xl md:text-4xl font-bold text-foreground mb-4">
            What you'll master in 100 Days
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            A visual blueprint of the Platform Engineering & Developer Experience scope —
            the operating model, interfaces, and seven capability pillars that this
            curriculum builds, end-to-end.
          </p>
        </div>

        {/* Operating Model */}
        <div className="rounded-2xl border border-border bg-card p-6 md:p-8 mb-6">
          <div className="flex items-start gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
              <Target size={20} className="text-accent" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">Operating Model</h3>
              <p className="text-sm text-muted-foreground">
                Principles & key targets that anchor every decision
              </p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                Principles
              </p>
              <div className="flex flex-wrap gap-2">
                {operatingModel.principles.map((p) => (
                  <span
                    key={p}
                    className="inline-flex items-center px-3 py-1.5 rounded-full bg-secondary text-secondary-foreground text-xs font-medium"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                Key Targets
              </p>
              <ul className="space-y-1.5">
                {operatingModel.targets.map((t) => (
                  <li
                    key={t}
                    className="text-sm text-foreground/90 flex items-start gap-2"
                  >
                    <span className="text-accent mt-1">▸</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Platform Interfaces */}
        <div className="rounded-2xl border border-border bg-card p-6 md:p-8 mb-6">
          <div className="flex items-start gap-3 mb-5">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
              <Layers size={20} className="text-accent" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">Platform Interfaces</h3>
              <p className="text-sm text-muted-foreground">
                How developers consume the platform
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {platformInterfaces.map((i) => (
              <a
                key={i.label}
                href={`#phase-${i.phase}`}
                className="inline-flex items-center px-3 py-1.5 rounded-lg border border-border bg-background text-sm text-foreground hover:border-accent hover:text-accent transition-colors"
              >
                {i.label}
              </a>
            ))}
          </div>
        </div>

        {/* Capability Pillars */}
        <div className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-4 px-1">
            Platform Capabilities · 7 Pillars
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {capabilityPillars.map((pillar) => {
              const Icon = pillar.icon;
              const c = colorClasses[pillar.color];
              return (
                <a
                  key={pillar.id}
                  href={`#phase-${pillar.phase}`}
                  className={`group relative p-5 rounded-2xl bg-card border border-border ${c.border} transition-all duration-300 hover:shadow-lg flex flex-col`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className={`w-11 h-11 rounded-xl ${c.iconBg} flex items-center justify-center ring-1 ring-transparent ${c.ring} transition`}
                    >
                      <Icon size={22} className={c.iconText} />
                    </div>
                    <span
                      className={`text-xs font-bold tracking-wider ${c.numberText}`}
                    >
                      {pillar.number}
                    </span>
                  </div>
                  <h4 className="text-base font-semibold text-foreground mb-1 leading-tight">
                    {pillar.title}
                  </h4>
                  <p className="text-xs text-muted-foreground mb-3 leading-relaxed">
                    {pillar.subtitle}
                  </p>
                  <ul className="space-y-1.5 mt-auto">
                    {pillar.bullets.map((b) => (
                      <li
                        key={b}
                        className="text-xs text-foreground/80 flex items-start gap-1.5 leading-snug"
                      >
                        <span className={`${c.iconText} mt-0.5`}>•</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-4 text-xs font-medium text-muted-foreground group-hover:text-accent transition-colors">
                    → Phase {pillar.phase}
                  </span>
                </a>
              );
            })}
          </div>
        </div>

        {/* Infrastructure & Tools */}
        <div className="rounded-2xl border border-border bg-card p-6 md:p-7">
          <div className="flex items-start gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
              <Wrench size={20} className="text-accent" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">
                Infrastructure & Tooling
              </h3>
              <p className="text-sm text-muted-foreground">
                The reference stack we'll touch across the journey
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {infrastructureStack.map((tool) => (
              <span
                key={tool}
                className="inline-flex items-center px-3 py-1.5 rounded-md bg-secondary/60 text-secondary-foreground text-xs font-medium"
              >
                {tool}
              </span>
            ))}
          </div>
          {/* IDP page temporarily hidden */}
        </div>
      </div>
    </section>
  );
}
