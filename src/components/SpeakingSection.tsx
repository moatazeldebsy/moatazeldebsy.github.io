import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, Mic } from "lucide-react";
import FeaturedTalks from "@/components/speaking/FeaturedTalks";
import Publications from "@/components/speaking/Publications";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

export default function SpeakingSection() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="speaking" className="py-12 md:py-16 section-padding bg-section-alt">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <p
          className={`text-sm font-medium tracking-widest uppercase text-accent mb-3 ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
        >
          Thought Leadership
        </p>
        <h2
          className={`text-3xl md:text-4xl font-bold text-foreground mb-8 leading-tight ${
            isVisible ? "animate-fade-up" : "opacity-0"
          }`}
          style={{ animationDelay: "0.1s" }}
        >
          Speaking, writing & credentials
        </h2>

        <div className="space-y-12">
          {/* Talks */}
          <div
            className={`${isVisible ? "animate-fade-up" : "opacity-0"}`}
            style={{ animationDelay: "0.2s" }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center">
                <Mic size={18} className="text-accent" />
              </div>
              <h3 className="font-semibold text-foreground">Conference Talks</h3>
            </div>
            <FeaturedTalks />
            <Link to="/speaking" className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline underline-offset-4">
              See all talks <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {/* Publications */}
          <div
            className={`${isVisible ? "animate-fade-up" : "opacity-0"}`}
            style={{ animationDelay: "0.35s" }}
          >
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 rounded-lg bg-accent/10 flex items-center justify-center">
                <BookOpen size={18} className="text-accent" />
              </div>
              <h3 className="font-semibold text-foreground">Publications</h3>
            </div>
            <Publications />
          </div>
        </div>
      </div>
    </section>
  );
}
