import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { Mail, Linkedin, Github, BookOpen, MapPin } from "lucide-react";

export default function ContactSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="contact" className="py-24 md:py-32 section-padding bg-hero text-hero-foreground">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <div className="max-w-2xl">
          <p
            className={`text-sm font-medium tracking-widest uppercase text-accent mb-3 ${
              isVisible ? "animate-fade-up" : "opacity-0"
            }`}
          >
            Get in Touch
          </p>
          <h2
            className={`text-3xl md:text-4xl font-bold mb-6 leading-tight ${
              isVisible ? "animate-fade-up" : "opacity-0"
            }`}
            style={{ animationDelay: "0.1s" }}
          >
            Let's build something great together
          </h2>
          <p
            className={`text-hero-muted leading-relaxed mb-4 ${
              isVisible ? "animate-fade-up" : "opacity-0"
            }`}
            style={{ animationDelay: "0.2s" }}
          >
            I'm open to Engineering Manager, Head of Platform Engineering and Head of Quality Engineering roles in Platform Engineering, Developer Experience, Quality Engineering, and SRE. Based in Berlin, open to remote — I usually reply within 24 hours.
          </p>
          <p
            className={`text-hero-muted text-sm leading-relaxed mb-10 ${
              isVisible ? "animate-fade-up" : "opacity-0"
            }`}
            style={{ animationDelay: "0.25s" }}
          >
            EU citizen, no work permit needed · English C1 · German B1 · Arabic native
          </p>

          <div
            className={`flex flex-col sm:flex-row gap-4 mb-12 ${
              isVisible ? "animate-fade-up" : "opacity-0"
            }`}
            style={{ animationDelay: "0.3s" }}
          >
            <a
              href="mailto:moatazeldebsy@gmail.com"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-accent text-accent-foreground font-medium text-sm hover:opacity-90 active:scale-[0.97] transition-all shadow-lg shadow-accent/20"
            >
              <Mail size={16} />
              Email Me
            </a>
            <a
              href="https://www.linkedin.com/in/moataz-nabil/"
              onClick={(e) => {
                e.preventDefault();
                window.open("https://www.linkedin.com/in/moataz-nabil/", "_blank", "noopener,noreferrer");
              }}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-lg border border-hero-muted/30 text-hero-foreground font-medium text-sm hover:border-hero-muted/60 active:scale-[0.97] transition-all"
            >
              <Linkedin size={16} />
              LinkedIn
            </a>
          </div>

          <div
            className={`flex flex-wrap gap-6 text-hero-muted text-sm ${
              isVisible ? "animate-fade-up" : "opacity-0"
            }`}
            style={{ animationDelay: "0.4s" }}
          >
            <span className="flex items-center gap-1.5">
              <MapPin size={14} /> Berlin, Germany
            </span>
            <a href="https://github.com/moatazeldebsy" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-hero-foreground transition-colors">
              <Github size={14} /> GitHub
            </a>
            <a href="https://dev.to/moataznabil" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 hover:text-hero-foreground transition-colors">
              <BookOpen size={14} /> Dev.to
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
