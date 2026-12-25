import { useState } from "react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { ChevronDown, MapPin, Building2, Calendar } from "lucide-react";

const experiences = [
  {
    period: "Sep 2023 – Present",
    year: "2023",
    title: "Engineering Manager, Platform Engineering & DevEx",
    company: "Aviv Group",
    location: "Berlin",
    type: "Leadership",
    highlights: [
      "Leading two platform teams of about 10 engineers across Germany and France, including hiring, coaching and performance",
      "Leading engineering enablement and operational excellence work that supports about 25 engineering teams",
      "Building self-service tools for engineering teams",
      "Modernised CI/CD with golden paths and quality gates for more consistent delivery",
      "Led adoption of GitHub Copilot and Claude Code, with a focus on safe usage and governance",
      "Led incident management and cross-team response, with follow-up on root causes",
    ],
    skills: ["Kubernetes", "Terraform", "Backstage", "GitHub Actions", "AI Tools"],
  },
  {
    period: "Apr 2021 – May 2023",
    year: "2021",
    title: "Developer Advocate",
    company: "Bitrise",
    location: "Berlin",
    type: "Advocacy",
    highlights: [
      "Bridged product, engineering, and developer communities to influence platform roadmap",
      "Delivered talks at droidcon, GitNation on CI/CD, DevOps, and cloud-native architectures",
      "Created educational content reaching thousands of developers globally",
    ],
    skills: ["CI/CD", "Public Speaking", "Content Creation", "Mobile DevOps"],
  },
  {
    period: "Dec 2018 – Mar 2021",
    year: "2018",
    title: "Senior Software Engineer, SDET",
    company: "Delivery Hero SE",
    location: "Berlin",
    type: "Engineering",
    highlights: [
      "Led mobile quality engineering for Android and iOS apps serving millions of daily users",
      "Built and scaled automation frameworks (Espresso, XCUITest, Appium)",
      "Integrated automated testing, monitoring and quality feedback into CI/CD to improve release reliability",
    ],
    skills: ["Android", "iOS", "Espresso", "XCUITest", "Appium"],
  },
  {
    period: "Oct 2016 – Nov 2018",
    year: "2016",
    title: "Software Engineer in Test (SDET)",
    company: "Zalando SE",
    location: "Berlin",
    type: "Engineering",
    highlights: [
      "Designed automation frameworks for frontend and REST APIs",
      "Integrated testing into Kubernetes-based CI environments",
    ],
    skills: ["Kubernetes", "REST APIs", "Test Automation", "CI/CD"],
  },
  {
    period: "2006 – 2016",
    year: "2006",
    title: "Earlier career in software development and testing",
    company: "Integrant, Cequens, Salis IT Services and others",
    location: "",
    type: "Engineering",
    highlights: [
      "Automation Test Lead at Integrant",
      "Test Lead / Scrum Master and Senior Test Engineer at Cequens",
      "Senior Agile Test Engineer at Salis IT Services",
      "Senior Software Developer at Smart IT, Web Developer at RAY-IT, Solution Developer at ITEC and Programming Instructor at YAT",
    ],
    skills: ["Test Automation", "Agile", "Software Development"],
  },
];

function TypeBadge({ type }: { type: string }) {
  const colors: Record<string, string> = {
    Leadership: "bg-accent/15 text-accent border-accent/30",
    Advocacy: "bg-blue-500/15 text-blue-400 border-blue-500/30 dark:text-blue-300",
    Engineering: "bg-emerald-500/15 text-emerald-600 border-emerald-500/30 dark:text-emerald-300",
  };

  return (
    <span className={`text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${colors[type] || ""}`}>
      {type}
    </span>
  );
}

function TimelineCard({
  exp,
  index,
  isVisible,
  isExpanded,
  onToggle,
}: {
  exp: (typeof experiences)[0];
  index: number;
  isVisible: boolean;
  isExpanded: boolean;
  onToggle: () => void;
}) {
  const isLeft = index % 2 === 0;

  return (
    <div
      className={`relative grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-0 md:gap-8 items-start ${
        isVisible ? "animate-fade-up" : "opacity-0"
      }`}
      style={{ animationDelay: `${0.2 + index * 0.15}s` }}
    >
      {/* Left content or spacer */}
      <div className="hidden md:block">
        {isLeft ? (
          <CardContent exp={exp} isExpanded={isExpanded} onToggle={onToggle} alignRight />
        ) : (
          <div />
        )}
      </div>

      {/* Center timeline node */}
      <div className="hidden md:flex flex-col items-center relative z-10">
        <div className="w-4 h-4 rounded-full bg-accent shadow-[0_0_12px_hsl(36_80%_52%/0.4)] ring-4 ring-background" />
        <span className="mt-2 text-[11px] font-bold text-accent tracking-wide">{exp.year}</span>
      </div>

      {/* Right content or spacer */}
      <div className={`hidden md:block ${isLeft ? "order-1" : ""}`}>
        {isLeft ? (
          <div />
        ) : (
          <CardContent exp={exp} isExpanded={isExpanded} onToggle={onToggle} />
        )}
      </div>

      {/* Mobile layout */}
      <div className="md:hidden pl-8 relative">
        {/* Mobile timeline node */}
        <div className="absolute left-0 top-1 w-3.5 h-3.5 rounded-full bg-accent shadow-[0_0_10px_hsl(36_80%_52%/0.35)] ring-[3px] ring-background z-10" />
        <CardContent exp={exp} isExpanded={isExpanded} onToggle={onToggle} />
      </div>
    </div>
  );
}

function CardContent({
  exp,
  isExpanded,
  onToggle,
  alignRight,
}: {
  exp: (typeof experiences)[0];
  isExpanded: boolean;
  onToggle: () => void;
  alignRight?: boolean;
}) {
  return (
    <div
      onClick={onToggle}
      className={`group cursor-pointer rounded-xl border border-border bg-card p-5 transition-all duration-300 hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5 ${
        isExpanded ? "border-accent/40 shadow-lg shadow-accent/5" : ""
      } ${alignRight ? "text-right" : ""}`}
    >
      <div className={`flex items-center gap-2 mb-2 flex-wrap ${alignRight ? "justify-end" : ""}`}>
        <TypeBadge type={exp.type} />
        <span className="flex items-center gap-1 text-xs text-muted-foreground">
          <Calendar className="w-3 h-3" />
          {exp.period}
        </span>
      </div>

      <h3 className="text-base font-semibold text-foreground mb-1 leading-snug group-hover:text-accent transition-colors">
        {exp.title}
      </h3>

      <div className={`flex items-center gap-3 text-sm text-muted-foreground mb-3 ${alignRight ? "justify-end" : ""}`}>
        <span className="flex items-center gap-1">
          <Building2 className="w-3.5 h-3.5 text-accent/70" />
          {exp.company}
        </span>
        {exp.location && (
          <span className="flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-accent/70" />
            {exp.location}
          </span>
        )}
      </div>

      {/* Expand toggle */}
      <button
        className={`flex items-center gap-1 py-1.5 -my-1.5 text-xs font-medium text-accent transition-all ${
          alignRight ? "ml-auto" : ""
        }`}
      >
        {isExpanded ? "Less" : "Details"}
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-300 ${isExpanded ? "rotate-180" : ""}`}
        />
      </button>

      {/* Expandable content */}
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isExpanded ? "max-h-96 opacity-100 mt-3" : "max-h-0 opacity-0"
        }`}
      >
        <div className="border-t border-border pt-3 space-y-2">
          <ul className={`space-y-1.5 ${alignRight ? "text-right" : ""}`}>
            {exp.highlights.map((h, j) => (
              <li key={j} className={`text-sm text-muted-foreground leading-relaxed flex gap-2 ${alignRight ? "flex-row-reverse" : ""}`}>
                <span className="shrink-0 mt-1.5 w-1.5 h-1.5 rounded-full bg-accent/60" />
                {h}
              </li>
            ))}
          </ul>

          <div className={`flex flex-wrap gap-1.5 pt-2 ${alignRight ? "justify-end" : ""}`}>
            {exp.skills.map((skill) => (
              <span
                key={skill}
                className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-muted text-muted-foreground"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ExperienceSection() {
  const { ref, isVisible } = useScrollReveal();
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  return (
    <section id="experience" className="py-24 md:py-32 section-padding bg-section-alt">
      <div className="max-w-5xl mx-auto" ref={ref}>
        <div className="text-center mb-16">
          <p
            className={`text-sm font-medium tracking-widest uppercase text-accent mb-3 ${
              isVisible ? "animate-fade-up" : "opacity-0"
            }`}
          >
            Career Journey
          </p>
          <h2
            className={`text-3xl md:text-4xl font-bold text-foreground leading-tight ${
              isVisible ? "animate-fade-up" : "opacity-0"
            }`}
            style={{ animationDelay: "0.1s" }}
          >
            Where I've made impact
          </h2>
        </div>

        {/* Desktop vertical line */}
        <div className="relative">
          <div className="hidden md:block absolute left-1/2 -translate-x-px top-0 bottom-0 w-px bg-gradient-to-b from-accent/40 via-border to-border" />
          {/* Mobile vertical line */}
          <div className="md:hidden absolute left-[6px] top-0 bottom-0 w-px bg-gradient-to-b from-accent/40 via-border to-border" />

          <div className="space-y-10 md:space-y-14">
            {experiences.map((exp, i) => (
              <TimelineCard
                key={i}
                exp={exp}
                index={i}
                isVisible={isVisible}
                isExpanded={expandedIndex === i}
                onToggle={() => setExpandedIndex(expandedIndex === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
