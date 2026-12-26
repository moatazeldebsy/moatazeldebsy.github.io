import { CalendarDays, ExternalLink, MapPin, Mic, Play } from "lucide-react";
import { featuredTalks } from "@/data/talks";

/** The latest talks, with details. Used on the homepage and the speaking page. */
export default function FeaturedTalks() {
  return (
    <div className="mb-6 grid md:grid-cols-2 gap-6 items-start">
      {featuredTalks.map((talk, i) => (
        <div
          key={i}
          className="group p-4 rounded-xl bg-accent/5 border border-accent/20 hover:border-accent/50 hover:bg-accent/10 transition-colors"
        >
          <div className="flex flex-wrap items-center gap-2 mb-2">
            {talk.videoUrl ? (
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-accent/15 border border-accent/30 text-[10px] font-semibold tracking-widest uppercase text-accent">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                </span>
                Now Live
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-accent/15 border border-accent/30 text-[10px] font-semibold tracking-widest uppercase text-accent">
                <Mic size={11} />
                {talk.date} talk
              </span>
            )}
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-accent/10 border border-accent/20 text-[10px] font-semibold tracking-wide uppercase text-accent">
              WeAreDevelopers World Congress
            </span>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full bg-foreground/5 border border-border text-[10px] font-semibold tracking-wide uppercase text-foreground/80">
              Berlin 2026
            </span>
          </div>
          <a
            href={talk.videoUrl ?? talk.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <p className="text-sm font-semibold text-foreground group-hover:text-accent transition-colors leading-snug">
              {talk.title}
              <ExternalLink size={12} className="inline ml-1.5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </p>
          </a>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-xs text-muted-foreground">
            <span className="font-medium text-foreground/80">{talk.venue}</span>
            <span className="inline-flex items-center gap-1"><MapPin size={11} className="text-accent" />{talk.location}</span>
            <span className="inline-flex items-center gap-1"><CalendarDays size={11} className="text-accent" />{talk.date}</span>
          </div>
          {talk.speaker && (
            <p className="mt-2 text-xs font-medium text-foreground/90">{talk.speaker}</p>
          )}
          {talk.abstract && (
            <details className="mt-3 text-xs text-muted-foreground leading-relaxed">
              <summary className="cursor-pointer py-1 font-medium text-accent hover:underline">About this talk</summary>
              <div className="mt-2 space-y-2">
                {talk.abstract.map((para, j) => (
                  <p key={j}>{para}</p>
                ))}
              </div>
            </details>
          )}
          {talk.videoUrl ? (
            <a
              href={talk.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-accent text-accent-foreground text-xs font-semibold hover:opacity-90 transition-opacity"
            >
              <Play size={13} />
              Watch the talk
              <ExternalLink size={11} />
            </a>
          ) : (
            <a
              href={talk.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-muted-foreground hover:text-accent transition-colors"
            >
              Workshop materials
              <ExternalLink size={11} className="text-accent" />
            </a>
          )}
        </div>
      ))}
    </div>
  );
}
