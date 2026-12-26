import { useState } from "react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import headshot from "@/assets/moataz-avatar.webp";

const questions = [
  {
    question: "What have you led?",
    answer:
      "I lead two platform teams of about 10 engineers in Germany and France, including hiring, coaching and performance. Our work supports about 25 engineering teams.",
  },
  {
    question: "How do you lead?",
    answer:
      "I coach people to make decisions. I don't make the decisions for them. High standards come from clear feedback and strong context, and my job is to remove what slows engineers down.",
  },
  {
    question: "How do you improve quality?",
    answer:
      "I build quality into the way teams deliver. At Aviv Group we modernised CI/CD with golden paths and quality gates. I also led incident management, with follow-up on root causes.",
  },
  {
    question: "What about AI tools?",
    answer: "I led the adoption of GitHub Copilot and Claude Code, with a focus on safe use and clear rules.",
  },
];

export default function InterviewSection() {
  const { ref, isVisible } = useScrollReveal();
  const [selected, setSelected] = useState(0);

  return (
    <section id="about" className="py-12 md:py-16 section-padding bg-background">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-center ${isVisible ? "animate-fade-up" : "opacity-0"}`}
      >
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            Ask me what you'd ask in an interview
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
            Short answers to the questions hiring managers usually start with.
          </p>
        </div>

        <div>
          <div className="grid grid-cols-2 gap-3 mb-5">
            {questions.map(({ question }, i) => (
              <button
                key={question}
                onClick={() => setSelected(i)}
                aria-pressed={i === selected}
                className={`rounded-xl border bg-card px-4 py-3.5 text-left text-sm font-semibold text-foreground transition-colors ${
                  i === selected ? "border-accent ring-1 ring-accent" : "border-border hover:border-accent/50"
                }`}
              >
                {question}
              </button>
            ))}
          </div>
          <div className="flex items-start gap-3.5 min-h-[15rem] sm:min-h-[11rem]">
            <img src={headshot} alt="" width={48} height={48} loading="lazy" className="h-12 w-12 shrink-0 rounded-full ring-2 ring-accent" />
            <p aria-live="polite" className="rounded-2xl rounded-tl-sm border border-border bg-card px-5 py-4 text-foreground leading-relaxed">
              {questions[selected].answer}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
