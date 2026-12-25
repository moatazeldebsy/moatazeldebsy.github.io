import type { ReactNode } from "react";

// Around a 256px portrait, whose centre is at 144, 200.
const TRACK = "M24 28H264V128A140 140 0 0 1 144 340V358";
const TEAM_GROUPS = [40, 92, 144, 196, 248];
const STEPS = ["commit", "test", "deploy"];

/** Decorative: a change travels from commit to about 25 teams, around the portrait. A still line on phones. */
export default function PlatformGraphic({ children }: { children: ReactNode }) {
  return (
    <div className="relative md:w-64 md:h-[410px] md:pt-[72px]">
      <svg
        viewBox="0 0 288 410"
        fill="none"
        className="hidden md:block absolute top-0 -left-4 w-72 h-[410px] text-[12px] font-medium"
        aria-hidden="true"
      >
        <path d={TRACK} className="stroke-accent/40" strokeWidth="2" />
        <path d={`M40 372V358H248V372${TEAM_GROUPS.slice(1, -1).map((x) => `M${x} 358V372`).join("")}`} className="stroke-accent/40" strokeWidth="2" />
        <path d={TRACK} pathLength="100" strokeDasharray="5 200" strokeDashoffset="5" strokeWidth="4" strokeLinecap="round" className="stroke-accent animate-pipeline-pulse" />
        {STEPS.map((step, i) => (
          <g key={step}>
            <circle cx={24 + i * 120} cy="28" r="5" className="fill-accent" />
            <text x={24 + i * 120} y="13" textAnchor="middle" className="fill-hero-muted">{step}</text>
          </g>
        ))}
        {TEAM_GROUPS.flatMap((x, group) =>
          [-2, -1, 0, 1, 2].map((n) => (
            <circle
              key={`${x}${n}`}
              cx={x + n * 9}
              cy="378"
              r="3"
              className="fill-accent opacity-40 animate-team-light"
              style={{ animationDelay: `${Math.abs(group - 2) * 0.15}s` }}
            />
          )),
        )}
        <text x="144" y="403" textAnchor="middle" className="fill-hero-muted">about 25 teams</text>
      </svg>

      {children}

      <svg viewBox="0 0 280 32" fill="none" className="md:hidden mt-5 mx-auto w-[280px] h-8 text-[12px] font-medium" aria-hidden="true">
        <path d="M28 6H252" className="stroke-accent/40" strokeWidth="2" />
        {[...STEPS, "25 teams"].map((step, i) => (
          <g key={step}>
            <circle cx={28 + i * (224 / 3)} cy="6" r="4" className="fill-accent" />
            <text x={28 + i * (224 / 3)} y="27" textAnchor="middle" className="fill-hero-muted">{step}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}
