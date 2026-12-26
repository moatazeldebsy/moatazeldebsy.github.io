import type { ReactNode } from "react";
import stagePhoto from "@/assets/stage.webp";

/** A shorter version of the homepage banner: photo above the text on phones, on the right otherwise. */
export default function PhotoBanner({ children }: { children: ReactNode }) {
  return (
    <section className="relative flex flex-col md:flex-row md:items-center md:min-h-[38rem] overflow-hidden section-padding bg-hero text-hero-foreground">
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--hero-fg)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--hero-fg)) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div className="hero-photo relative -mx-6 h-80 shrink-0 overflow-hidden md:absolute md:inset-y-0 md:right-0 md:mx-0 md:h-auto md:w-1/2">
        <img
          src={stagePhoto}
          alt="Moataz Eldebsy giving a talk on stage"
          width={1280}
          height={1664}
          fetchPriority="high"
          className="h-full w-[114%] max-w-none -ml-[14%] md:w-full md:ml-0 object-cover object-[50%_12%] md:object-[45%_12%] dark:brightness-[0.82]"
        />
      </div>
      <div className="relative max-w-6xl mx-auto w-full pt-2 pb-12 md:pt-28 md:pb-16">
        <div className="md:w-[54%]">
          {children}
        </div>
      </div>
    </section>
  );
}
