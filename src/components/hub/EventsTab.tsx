import { useMemo, useState } from "react";
import { CalendarDays, MapPin, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { events, eventRegions } from "@/data/hub/events";

export default function EventsTab() {
  const [region, setRegion] = useState<(typeof eventRegions)[number]>("All");
  const [format, setFormat] = useState<"All" | "In-person" | "Virtual" | "Hybrid">("All");

  const filtered = useMemo(() => {
    return events
      .filter((e) => region === "All" || e.region === region)
      .filter((e) => format === "All" || e.format === format)
      .sort((a, b) => a.isoDate.localeCompare(b.isoDate));
  }, [region, format]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3">
        <div className="flex flex-wrap gap-2">
          {eventRegions.map((r) => (
            <button
              key={r}
              onClick={() => setRegion(r)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                region === r
                  ? "bg-accent text-accent-foreground border-accent"
                  : "border-border text-muted-foreground hover:text-foreground hover:border-accent/40"
              }`}
            >
              {r}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2 md:ml-auto">
          {(["All", "In-person", "Virtual", "Hybrid"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFormat(f)}
              className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                format === f
                  ? "bg-foreground text-background border-foreground"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((event) => (
          <a
            key={event.name}
            href={event.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-5 rounded-xl bg-card border border-border hover:border-accent/40 transition-all hover:shadow-lg hover:shadow-accent/5 flex flex-col gap-3"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-base font-semibold text-foreground group-hover:text-accent transition-colors">
                {event.name}
              </h3>
              <ExternalLink size={14} className="text-muted-foreground shrink-0 mt-1" />
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">{event.description}</p>
            <div className="flex flex-wrap gap-3 text-xs text-muted-foreground mt-auto pt-2">
              <span className="inline-flex items-center gap-1">
                <CalendarDays size={12} />
                {event.date}
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin size={12} />
                {event.location}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary" className="text-[10px]">{event.format}</Badge>
              <Badge variant="outline" className="text-[10px]">{event.region}</Badge>
              {event.cfpDeadline && (
                <Badge className="text-[10px] bg-accent/10 text-accent border-accent/30 hover:bg-accent/20">
                  CFP: {event.cfpDeadline}
                </Badge>
              )}
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
