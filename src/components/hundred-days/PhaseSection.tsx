import {
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import DayCard from "./DayCard";
import type { Phase } from "@/data/hundredDaysData";

interface PhaseSectionProps {
  phase: Phase;
  basePath?: string;
  availableDays?: number[];
}

export default function PhaseSection({ phase, basePath, availableDays }: PhaseSectionProps) {
  return (
    <AccordionItem value={phase.id} id={`phase-${phase.number}`} className="border border-border rounded-2xl mb-4 overflow-hidden">
      <AccordionTrigger className="px-6 py-5 hover:no-underline hover:bg-secondary/50 transition-colors">
        <div className="flex items-center gap-4 text-left">
          <span className="shrink-0 w-10 h-10 rounded-xl bg-accent text-accent-foreground font-bold text-sm flex items-center justify-center">
            {phase.number}
          </span>
          <div>
            <h3 className="text-lg font-semibold text-foreground">{phase.title}</h3>
            <p className="text-sm text-muted-foreground mt-0.5">
              Days {(phase.number - 1) * 10 + 1}–{phase.number * 10} · {phase.subtitle}
            </p>
          </div>
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-6 pb-6">
        <div className="grid gap-3 mt-2">
          {phase.days.map((day) => (
            <DayCard key={day.day} day={day} basePath={basePath} availableDays={availableDays} />
          ))}
        </div>
      </AccordionContent>
    </AccordionItem>
  );
}
