import { ArrowDown, Github, Linkedin, BookOpen, Download } from "lucide-react";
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

      <div className="relative max-w-6xl mx-auto section-padding pt-32 pb-32 md:pt-6 md:pb-0 w-full">
        <div className="flex flex-col-reverse md:flex-row items-center gap-12 md:gap-16">
          {/* Text content */}
          <div className="flex-1">
            <p className="text-hero-muted text-sm font-medium tracking-widest uppercase mb-6 opacity-0 animate-fade-in" style={{ animationDelay: "0.1s" }}>
              Engineering Manager · Berlin, Germany
            </p>

            <div className="flex items-start gap-3 mb-6 opacity-0 animate-fade-up" style={{ animationDelay: "0.25s" }}>
              <h1 className="text-5xl font-bold leading-[0.95] md:text-5xl">
                Moataz
                <br />
                Eldebsy
              </h1>
            </div>

            <div className="inline-flex flex-wrap items-center gap-x-3 gap-y-2 mb-4 px-4 py-2.5 rounded-xl border border-green-500/30 bg-green-500/10 opacity-0 animate-fade-up" style={{ animationDelay: "0.35s" }}>
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <span className="inline-flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm font-medium text-green-600 dark:text-green-400">
                {["Engineering Manager", "Quality Engineering", "Platform Engineering", "DevEx", "Cloud & Reliability"].map(
                  (role, i, arr) => (
                    <span key={role} className="inline-flex items-center whitespace-nowrap">
                      {role}
                      {i < arr.length - 1 && <span className="ml-1.5 opacity-40">|</span>}
                    </span>
                  )

                )}
              </span>


              <a
                href="mailto:moatazeldebsy@gmail.com"
                className="text-xs font-medium text-accent hover:underline"
              >
                Get in touch →
              </a>
            </div>

            <div className="flex flex-col gap-1.5 mb-2 opacity-0 animate-fade-up text-sm text-hero-muted" style={{ animationDelay: "0.38s" }}>
              <a href="#projects" className="hover:text-accent transition-colors">
                🚀 Built an <span className="font-medium text-hero-foreground/80">Internal Developer Platform</span>
              </a>
              <a href="/100-days/platform" className="hover:text-accent transition-colors">
                📚 Launched <span className="font-medium text-hero-foreground/80">100 Days of Platform Engineering & DevEx</span>
              </a>
              <a href="/100-days/qa" className="hover:text-accent transition-colors">
                🧪 New: <span className="font-medium text-hero-foreground/80">100 Days of Quality Engineering & Test Automation</span>
              </a>
            </div>

            <p className="text-lg text-hero-muted leading-relaxed max-w-xl mb-10 opacity-0 animate-fade-up text-left md:text-base" style={{ animationDelay: "0.45s" }}>
              Building engineering organizations that ship better software, faster.
              <span className="text-accent font-medium"> Platform Engineering</span>,{" "}
              <span className="text-accent font-medium">Developer Experience</span> ,{" "}
              <span className="text-accent font-medium">Quality Engineering</span>.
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

            <div className="flex flex-wrap gap-4 mb-12 opacity-0 animate-fade-up" style={{ animationDelay: "0.6s" }}>
              <a
                href="#contact"
                className="px-7 py-3 rounded-lg bg-accent text-accent-foreground font-medium text-sm hover:opacity-90 active:scale-[0.97] transition-all shadow-lg shadow-accent/20"
              >
                Let's Connect
              </a>
              <a
                href="#experience"
                className="px-7 py-3 rounded-lg border border-hero-muted/30 text-hero-foreground font-medium text-sm hover:border-hero-muted/60 active:scale-[0.97] transition-all"
              >
                View Experience
              </a>
              <a
                href="#certifications"
                className="px-7 py-3 rounded-lg border border-hero-muted/30 text-hero-foreground font-medium text-sm hover:border-hero-muted/60 active:scale-[0.97] transition-all"
              >
                Certifications
              </a>
              {SHOW_CV_DOWNLOAD && (
                <a
                  href="/Moataz_Eldebsy_CV.pdf"
                  download="Moataz_Eldebsy_CV.pdf"
                  className="inline-flex items-center gap-2 px-7 py-3 rounded-lg border border-accent/50 text-accent font-medium text-sm hover:bg-accent/10 active:scale-[0.97] transition-all"
                >
                  <Download size={16} />
                  Download CV
                </a>
              )}

            </div>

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
            <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden ring-4 ring-accent/20 shadow-2xl shadow-black/30">
              <img
                src={headshot}
                alt="Moataz Eldebsy"
                width={512}
                height={512}
                fetchPriority="high"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <a href="#about" aria-label="Scroll to About section" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-hero-muted hover:text-hero-foreground transition-colors animate-bounce">
        <ArrowDown size={20} />
      </a>
    </section>
  );
}
