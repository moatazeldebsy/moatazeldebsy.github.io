import { Play } from "lucide-react";
import type { talks } from "@/data/talks";

// Saved YouTube thumbnails, named after the video id.
const thumbnails = import.meta.glob<string>("@/assets/talks/*.webp", { eager: true, import: "default" });
const thumbnailOf = (url: string) => {
  const id = new URL(url).searchParams.get("v");
  return Object.entries(thumbnails).find(([path]) => path.endsWith(`/${id}.webp`))?.[1];
};

export default function TalkCard({ talk }: { talk: (typeof talks)[0] }) {
  const thumbnail = thumbnailOf(talk.url);
  return (
    <a
      href={talk.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card hover:border-accent/50 transition-colors"
    >
      <div className="relative aspect-video overflow-hidden bg-hero">
        {thumbnail ? (
          <img src={thumbnail} alt="" width={480} height={270} loading="lazy" className="h-full w-full object-cover" />
        ) : (
          <div className="flex h-full items-center justify-center bg-accent/10 text-lg font-bold text-accent">{talk.venue}</div>
        )}
        <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-accent text-accent-foreground shadow-lg">
          <Play size={15} fill="currentColor" aria-hidden="true" />
        </span>
      </div>
      <div className="p-4">
        <p className="text-xs font-medium text-accent mb-1">{talk.venue}</p>
        <p className="text-sm font-semibold leading-snug text-foreground group-hover:text-accent transition-colors">{talk.title}</p>
      </div>
    </a>
  );
}
