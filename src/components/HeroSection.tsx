import { ArrowDown, Github, Linkedin, BookOpen, Download } from "lucide-react";
import { Link } from "react-router-dom";
import stagePhoto from "@/assets/stage-react-day.webp";
import { SHOW_CV_DOWNLOAD, SHOW_SUBSTACK_CTA } from "@/lib/featureFlags";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col md:flex-row md:items-center bg-hero text-hero-foreground overflow-hidden section-padding">
      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--hero-fg)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--hero-fg)) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Stage photo: above the text on phones, the right side of the screen otherwise */}
      <div className="hero-photo relative -mx-6 h-80 shrink-0 overflow-hidden md:absolute md:inset-y-0 md:right-0 md:mx-0 md:h-auto md:w-1/2 opacity-0 animate-fade-in" style={{ animationDelay: "0.1s" }}>
        <img
          src={stagePhoto}
          alt="Moataz Eldebsy speaking on stage at React Day Berlin"
          width={1050}
          height={1200}
          fetchPriority="high"
          className="h-full w-[122%] max-w-none -ml-[12%] md:w-full md:ml-0 object-cover object-[50%_12%] md:object-[33%_0%] lg:object-[0%_0%] dark:brightness-[0.82]"
        />
      </div>

      <div className="relative max-w-6xl mx-auto pt-2 pb-24 md:pt-24 xl:pt-6 xl:pb-0 w-full">
        <div>
          {/* Text content */}
          <div className="md:w-[54%] xl:w-[59%]">
            <p className="text-sm md:text-base font-semibold mb-1 opacity-0 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Moataz Eldebsy <span className="font-normal text-hero-muted">(also known as Moataz Nabil)</span>
            </p>
            <p className="text-accent text-xs md:text-sm font-semibold tracking-wide md:tracking-wider uppercase mb-5 opacity-0 animate-fade-in" style={{ animationDelay: "0.15s" }}>
              Engineering Manager · Berlin, open to remote
            </p>

            <h1 className="text-4xl lg:text-[2.75rem] xl:text-5xl font-bold leading-[1.1] mb-5 opacity-0 animate-fade-up" style={{ animationDelay: "0.2s" }}>
              I&nbsp;help developers ship faster, with fewer defects.
            </h1>

            <p className="text-base md:text-lg text-hero-muted leading-relaxed max-w-xl mb-6 opacity-0 animate-fade-up" style={{ animationDelay: "0.38s" }}>
              With 15+ years in software, I now lead two platform teams at Aviv Group. Our work supports about 25
              engineering teams.
            </p>

            <p className="inline-flex items-center gap-3 mb-8 px-4 py-2.5 rounded-xl border border-green-500/30 bg-green-500/10 text-sm font-medium text-green-800 dark:text-green-400 opacity-0 animate-fade-up" style={{ animationDelay: "0.45s" }}>
              <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-green-500" aria-hidden="true" />
              Open to Engineering Manager, Head of Platform and Head of Quality Engineering roles
            </p>

            {SHOW_SUBSTACK_CTA && (
              <div className="max-w-md mb-8 opacity-0 animate-fade-up" style={{ animationDelay: "0.52s" }}>
                <a
                  href="https://moataznabil.substack.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center h-10 px-5 rounded-lg bg-accent text-accent-foreground text-sm font-medium hover:opacity-90 transition-all shadow-lg shadow-accent/20"
                >
                  Subscribe on Substack
                </a>
              </div>
            )}

            <div className="flex flex-wrap gap-4 mb-8 opacity-0 animate-fade-up" style={{ animationDelay: "0.6s" }}>
              <a
                href="mailto:moatazeldebsy@gmail.com?subject=Role%20opportunity"
                className="px-7 py-3 rounded-lg bg-accent text-accent-foreground font-medium text-sm hover:opacity-90 active:scale-[0.97] transition-all shadow-lg shadow-accent/20"
              >
                Email me about a role
              </a>
              {SHOW_CV_DOWNLOAD ? (
                <a
                  href="/Moataz_Eldebsy_CV.pdf"
                  download="Moataz_Eldebsy_CV.pdf"
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-lg border border-accent/50 text-accent font-medium text-sm hover:bg-accent/10 active:scale-[0.97] transition-all"
                >
                  <Download size={16} />
                  Download CV
                </a>
              ) : (
                <a
                  href="mailto:moatazeldebsy@gmail.com?subject=CV%20request"
                  className="px-7 py-3 rounded-lg border border-hero-muted/30 text-hero-foreground font-medium text-sm hover:border-hero-muted/60 active:scale-[0.97] transition-all"
                >
                  Request my CV
                </a>
              )}
              <a
                href="#experience"
                className="px-7 py-3 rounded-lg border border-hero-muted/30 text-hero-foreground font-medium text-sm hover:border-hero-muted/60 active:scale-[0.97] transition-all"
              >
                View experience
              </a>
            </div>

            <p className="text-sm text-hero-muted leading-relaxed max-w-xl mb-8 opacity-0 animate-fade-up" style={{ animationDelay: "0.68s" }}>
              Also: creator of an{" "}
              <Link to="/platform" className="text-accent underline underline-offset-4">open-source platform template</Link>, author of the{" "}
              <a href="#speaking" className="text-accent underline underline-offset-4">Mobile DevOps Playbook</a>, and teacher of{" "}
              <Link to="/100-days" className="text-accent underline underline-offset-4">500 free lessons</Link>.
            </p>

            <div className="flex items-center gap-5 opacity-0 animate-fade-up" style={{ animationDelay: "0.75s" }}>
              <a href="https://www.linkedin.com/in/moataz-nabil/" onClick={(e) => { e.preventDefault(); window.open("https://www.linkedin.com/in/moataz-nabil/", "_blank", "noopener,noreferrer"); }} target="_blank" rel="noopener noreferrer" className="text-hero-muted hover:text-hero-foreground transition-colors" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="https://github.com/moatazeldebsy" target="_blank" rel="noopener noreferrer" className="text-hero-muted hover:text-hero-foreground transition-colors" aria-label="GitHub">
                <Github size={20} />
              </a>
              <a href="https://dev.to/moataznabil" target="_blank" rel="noopener noreferrer" className="text-hero-muted hover:text-hero-foreground transition-colors" aria-label="Dev.to">
                <BookOpen size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>

      <a href="#about" aria-label="Scroll to About section" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-hero-muted hover:text-hero-foreground transition-colors">
        <ArrowDown size={20} />
      </a>
    </section>
  );
}
