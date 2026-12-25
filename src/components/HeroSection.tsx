import { ArrowDown, Github, Linkedin, BookOpen, Download } from "lucide-react";
import { Link } from "react-router-dom";
import PlatformGraphic from "@/components/PlatformGraphic";
import headshot from "@/assets/moataz-avatar.webp";
import { SHOW_CV_DOWNLOAD, SHOW_SUBSTACK_CTA } from "@/lib/featureFlags";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center bg-hero text-hero-foreground overflow-hidden">
      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(hsl(var(--hero-fg)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--hero-fg)) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative max-w-6xl mx-auto section-padding pt-24 pb-24 xl:pt-6 xl:pb-0 w-full">
        <div className="flex flex-col-reverse md:flex-row items-center gap-6 md:gap-16">
          {/* Text content */}
          <div className="flex-1">
            <p className="text-hero-muted text-xs md:text-sm font-medium tracking-wide md:tracking-widest uppercase mb-3 md:mb-6 opacity-0 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Engineering Manager · Berlin, open to remote
            </p>

            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-1 opacity-0 animate-fade-up" style={{ animationDelay: "0.2s" }}>
              Moataz Eldebsy
            </h1>
            <p className="text-sm text-hero-muted mb-4 opacity-0 animate-fade-up" style={{ animationDelay: "0.25s" }}>
              Also known as Moataz Nabil
            </p>

            <p className="text-xl md:text-2xl font-medium leading-snug max-w-xl mb-5 opacity-0 animate-fade-up" style={{ animationDelay: "0.3s" }}>
              I lead platform and quality engineering teams that help developers ship faster, with fewer defects.
            </p>

            <p className="text-base text-hero-muted leading-relaxed max-w-xl mb-6 opacity-0 animate-fade-up" style={{ animationDelay: "0.38s" }}>
              At Aviv Group I lead two platform teams of about 10 engineers. We build self-service tools, and our work
              supports about 25 engineering teams. Before that, I worked at Bitrise, Delivery Hero and Zalando.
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
              <Link to="/100-days" className="text-accent underline underline-offset-4">200 free lessons</Link>.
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

          {/* Headshot */}
          <div className="shrink-0 opacity-0 animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <PlatformGraphic>
              <div className="relative mx-auto w-28 h-28 md:w-64 md:h-64 rounded-full overflow-hidden ring-4 ring-accent/20 shadow-2xl shadow-black/30">
                <img
                  src={headshot}
                  alt="Moataz Eldebsy"
                  width={512}
                  height={512}
                  fetchPriority="high"
                  className="w-full h-full object-cover"
                />
              </div>
            </PlatformGraphic>
          </div>
        </div>
      </div>

      <a href="#about" aria-label="Scroll to About section" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-hero-muted hover:text-hero-foreground transition-colors">
        <ArrowDown size={20} />
      </a>
    </section>
  );
}
