import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Mail } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import headshot from "@/assets/moataz-avatar.webp";

const questions = [
  {
    question: "What have you led?",
    summary: "Two platform teams, about 10 engineers, in two countries.",
    answer:
      "I hire, onboard and coach engineers across Germany and France, and I'm responsible for their performance. Our work supports about 25 engineering teams.",
    link: "See my experience",
    to: "/#experience",
  },
  {
    question: "How do you lead?",
    summary: "I coach people to make decisions. I don't make the decisions for them.",
    answer:
      "I set high standards, share the context behind the work and remove what slows engineers down. That includes the hard part: when someone is underperforming, I address it with feedback, coaching and clear expectations.",
    link: "See what I bring to a team",
    to: "/#strengths",
  },
  {
    question: "How do you set priorities?",
    summary: "Together with the people who depend on the work.",
    answer:
      "I set roadmaps with engineering, product, security and business stakeholders. We review DORA and other engineering metrics together to decide what to improve next.",
    link: "See the platform I built",
    to: "/platform",
  },
  {
    question: "How do you improve quality?",
    summary: "I build it into the way teams deliver.",
    answer:
      "At Aviv Group we modernised CI/CD with golden paths and quality gates. I also led incident management, and made sure root causes were followed up.",
    link: "See how I approach quality",
    to: "/qa",
  },
  {
    question: "What about AI tools?",
    summary: "I led the adoption of GitHub Copilot and Claude Code.",
    answer:
      "I focused on everyday engineering work, safe use and clear rules. I also teach it: my conference workshop covers testing with Copilot without losing trust in the results.",
    link: "See my talks and workshops",
    to: "/speaking",
  },
  {
    question: "What do you want next?",
    summary: "To lead platform or quality engineering, and the people behind it.",
    answer:
      "I'm open to Engineering Manager, Head of Platform and Head of Quality Engineering roles, in Berlin or remote. I'm an EU citizen, so no work permit is needed.",
    link: "Get in touch",
    to: "/#contact",
  },
];

export default function InterviewSection() {
  const { ref, isVisible } = useScrollReveal();
  const [selected, setSelected] = useState(0);
  const current = questions[selected];

  return (
    <section id="about" className="py-12 md:py-16 section-padding bg-background">
      <div
        ref={ref}
        className={`max-w-6xl mx-auto grid lg:grid-cols-[2fr_3fr] gap-10 lg:gap-16 items-center ${isVisible ? "animate-fade-up" : "opacity-0"}`}
      >
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            Ask me what you'd ask in an interview
          </h2>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-md mb-6">
            Short answers to the questions hiring managers usually start with.
          </p>
          <a
            href="mailto:moatazeldebsy@gmail.com?subject=A%20question%20for%20you"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-accent text-accent-foreground font-medium text-sm hover:opacity-90 active:scale-[0.97] transition-all"
          >
            <Mail size={16} aria-hidden="true" />
            Ask your own question
          </a>
        </div>

        <div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
            {questions.map(({ question }, i) => (
              <button
                key={question}
                onClick={() => setSelected(i)}
                aria-pressed={i === selected}
                className={`rounded-xl border px-4 py-3.5 text-left text-sm font-semibold transition-colors ${
                  i === selected
                    ? "border-accent bg-accent text-accent-foreground"
                    : "border-border bg-card text-foreground hover:border-accent/50"
                }`}
              >
                {question}
              </button>
            ))}
          </div>
          <div className="flex items-start gap-3.5 min-h-[25.5rem] sm:min-h-[16rem] lg:min-h-[19.5rem] xl:min-h-[16rem]">
            <img src={headshot} alt="" width={56} height={56} loading="lazy" className="h-12 w-12 sm:h-14 sm:w-14 shrink-0 rounded-full ring-2 ring-accent" />
            <div aria-live="polite" className="flex-1 rounded-2xl rounded-tl-sm border border-border bg-card px-5 py-5 sm:px-6 text-foreground">
              <div key={selected} className="animate-fade-in">
                <p className="text-lg sm:text-xl font-semibold leading-snug mb-3">{current.summary}</p>
                <p className="text-muted-foreground leading-relaxed mb-4">{current.answer}</p>
                <Link to={current.to} className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline underline-offset-4">
                  {current.link} <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
