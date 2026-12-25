import { Lightbulb, ExternalLink, Wrench, Lock, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { DayContent } from "@/data/hundredDaysData";
import { Badge } from "@/components/ui/badge";

// Days that have full content pages
export const AVAILABLE_DAYS = Array.from({ length: 100 }, (_, i) => i + 1);

interface DayCardProps {
  day: DayContent;
  basePath?: string;
  availableDays?: number[];
}

export default function DayCard({ day, basePath = "/100-days", availableDays = AVAILABLE_DAYS }: DayCardProps) {
  const isAvailable = availableDays.includes(day.day);

  return (
    <div className="p-5 rounded-xl bg-card border border-border hover:border-accent/40 transition-all duration-300 hover:shadow-md hover:shadow-accent/5">
      <div className="flex items-start gap-4">
        <span className="shrink-0 w-10 h-10 rounded-lg bg-accent/10 text-accent font-bold text-sm flex items-center justify-center">
          {day.day}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="text-base font-semibold text-foreground">{day.title}</h4>
            {!isAvailable && (
              <Badge variant="outline" className="text-[10px] px-1.5 py-0 h-5 text-muted-foreground border-muted-foreground/30">
                <Lock size={10} className="mr-1" />
                Coming Soon
              </Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed mb-3">{day.description}</p>

          {/* Topics */}
          <div className="flex flex-wrap gap-1.5 mb-3">
            {day.topics.map((topic) => (
              <span
                key={topic}
                className="text-xs px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground"
              >
                {topic}
              </span>
            ))}
          </div>

          {/* Tools */}
          {day.tools && day.tools.length > 0 && (
            <div className="flex items-center gap-2 mb-2 text-xs text-muted-foreground">
              <Wrench size={13} className="text-accent shrink-0" />
              <span>{day.tools.join(", ")}</span>
            </div>
          )}

          {/* Resources */}
          {day.resources && day.resources.length > 0 && (
            <div className="flex flex-wrap gap-3 mb-2">
              {day.resources.map((r) => (
                <a
                  key={r.url}
                  href={r.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-accent hover:underline"
                >
                  <ExternalLink size={12} />
                  {r.label}
                </a>
              ))}
            </div>
          )}

          {/* Tip */}
          {day.tip && (
            <div className="flex items-start gap-2 mt-3 p-3 rounded-lg bg-accent/5 border border-accent/10">
              <Lightbulb size={14} className="text-accent shrink-0 mt-0.5" />
              <p className="text-xs text-muted-foreground leading-relaxed">{day.tip}</p>
            </div>
          )}

          {/* CTA */}
          {isAvailable && (
            <Link
              to={`${basePath}/day/${day.day}`}
              className="inline-flex items-center gap-1.5 mt-3 text-sm font-medium text-accent hover:underline"
            >
              Read full lesson
              <ArrowRight size={14} />
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
