import { Link } from "react-router-dom";
import { ArrowRight, ClipboardCheck, Mail, MessagesSquare, Phone, Presentation, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import portrait from "@/assets/portrait.webp";
import { SHOW_PAID_OFFERS } from "@/lib/featureFlags";

const emailLink = (subject: string) =>
  `mailto:moatazeldebsy@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    "Hi Moataz,\n\nMy situation:\n\nWhat I'd like to achieve:\n\nWhen would suit me:\n",
  )}`;

const mainOffers = [
  {
    icon: Users,
    free: true,
    title: "1:1 mentoring",
    audience: "For engineers and new managers",
    text: "Talk through a career move, a hard situation in your team, or your path into platform or quality engineering.",
    outcome: "An outside view and one or two things to try next.",
    cta: "Ask about mentoring",
    subject: "Mentoring request",
  },
  {
    icon: MessagesSquare,
    free: false,
    title: "Consultation",
    audience: "For engineering leaders and teams",
    text: "Get a second opinion on your developer platform, CI/CD, test strategy, or how to roll out AI tools safely.",
    outcome: "A clear view of the problem and what to do first.",
    cta: "Ask about a consultation",
    subject: "Consultation request",
  },
];

// Not in the published files at all while the flag is off.
const paidOffers = SHOW_PAID_OFFERS
  ? [
      {
        icon: Phone,
        free: false,
        title: "Advisory call",
        audience: "For engineering leaders with a decision to make",
        text: "Bring one problem, such as where to start with a platform, how to roll out AI tools safely, or why delivery is slow.",
        outcome: "A clear recommendation and next steps.",
        cta: "Ask about a call",
        subject: "Advisory call",
      },
      {
        icon: ClipboardCheck,
        free: false,
        title: "Platform or quality review",
        audience: "For teams that want to ship with fewer problems",
        text: "I look at your CI/CD, test strategy, quality gates or developer platform, and talk to the people who use them.",
        outcome: "Written findings, with the most important fixes first.",
        cta: "Ask about a review",
        subject: "Platform or quality review",
      },
      {
        icon: Presentation,
        free: false,
        title: "Team workshop",
        audience: "For engineering and QA teams",
        text: "Hands-on sessions on topics I teach and speak about: testing with GitHub Copilot, contract testing, or mobile DevOps.",
        outcome: "Working examples your team can keep using.",
        cta: "Ask about a workshop",
        subject: "Team workshop",
      },
    ]
  : [];
const offers = [...mainOffers, ...paidOffers];

const steps = [
  { title: "Email me", text: "Tell me your situation and what you want to achieve. A few lines are enough." },
  { title: "Short intro call", text: "We check that I'm the right person to help. If I'm not, I'll say so." },
  { title: "Agree the plan", text: "We decide what to work on, and when, before anything starts." },
];

const proof = [
  { value: "~25", text: "engineering teams supported by the work I lead", link: "See my experience", to: "/#experience" },
  { value: "14", text: "talks on testing, CI/CD and mobile DevOps", link: "Watch my talks", to: "/speaking" },
  { value: "60", text: "templates in my open-source developer platform", link: "See the platform", to: "/platform" },
];

const faqs = [
  { question: "Is it remote or on site?", answer: SHOW_PAID_OFFERS ? "Remote by default. I'm based in Berlin, so workshops there can be in person." : "Remote. I'm based in Berlin." },
  { question: "Which languages do you work in?", answer: "English and Arabic." },
  {
    question: "What don't you take on?",
    answer: "Full-time contracts, and any work that conflicts with my job. If I can't help, I'll tell you early.",
  },
];

const heading = "text-2xl md:text-3xl font-bold text-foreground mb-8";

export default function WorkWithMe() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <section className="section-padding bg-hero text-hero-foreground pt-28 pb-12 md:pt-36 md:pb-20">
        <div className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row md:items-center md:justify-between gap-8 md:gap-12">
          <div className="md:flex-1 md:max-w-2xl">
            <h1 className="text-4xl lg:text-[2.75rem] xl:text-5xl font-bold mb-6 leading-[1.1]">
              Practical help with platform, quality and developer experience
            </h1>
            <p className="text-lg text-hero-muted max-w-xl leading-relaxed mb-8">
              I've spent 15+ years in software and now lead two platform teams.{" "}
              {SHOW_PAID_OFFERS
                ? "I mentor people for free, and help teams with advice, reviews and workshops."
                : "I mentor engineers and new managers, and advise teams that want to ship faster with fewer defects."}
            </p>
            <a
              href="#offers"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-lg bg-accent text-accent-foreground text-sm font-medium hover:opacity-90 transition-opacity"
            >
              See how I can help <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
          <img
            src={portrait}
            alt="Portrait of Moataz Eldebsy"
            width={800}
            height={800}
            fetchPriority="high"
            className="w-44 h-44 md:w-64 md:h-64 lg:w-96 lg:h-96 shrink-0 rounded-3xl object-cover dark:brightness-90"
          />
        </div>
      </section>

      <section id="offers" className="py-12 md:py-16 section-padding bg-section-alt">
        <div className="max-w-6xl mx-auto">
          <h2 className={heading}>How I can help</h2>
          <ul className="grid md:grid-cols-2 gap-6">
            {offers.map((offer) => (
              <li
                key={offer.title}
                className={`flex flex-col items-start p-7 rounded-2xl bg-card border ${offer.free ? "border-accent" : "border-border"}`}
              >
                <div className="flex w-full items-center justify-between mb-5">
                  <offer.icon size={24} className="text-accent" aria-hidden="true" />
                  {(offer.free || SHOW_PAID_OFFERS) && (
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        offer.free ? "bg-accent text-accent-foreground" : "border border-border text-muted-foreground"
                      }`}
                    >
                      {offer.free ? "Free" : "Paid"}
                    </span>
                  )}
                </div>
                <h3 className="text-xl font-semibold mb-1">{offer.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{offer.audience}</p>
                <p className="leading-relaxed mb-4">{offer.text}</p>
                <p className="leading-relaxed mb-6">
                  <span className="font-semibold">You leave with:</span> {offer.outcome}
                </p>
                <a
                  href={emailLink(offer.subject)}
                  className="mt-auto inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-accent/50 text-accent text-sm font-medium hover:bg-accent/10 transition-colors"
                >
                  <Mail size={16} aria-hidden="true" /> {offer.cta}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 md:py-16 section-padding">
        <div className="max-w-6xl mx-auto">
          <h2 className={heading}>How it works</h2>
          <ol className="grid md:grid-cols-3 gap-8">
            {steps.map((step, i) => (
              <li key={step.title}>
                <p className="text-2xl font-bold text-accent mb-2" aria-hidden="true">{i + 1}</p>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-12 md:py-16 section-padding bg-section-alt">
        <div className="max-w-6xl mx-auto">
          <h2 className={heading}>What I bring</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {proof.map((item) => (
              <div key={item.to}>
                <p className="text-4xl font-bold tracking-tight text-accent mb-1">{item.value}</p>
                <p className="leading-relaxed mb-3">{item.text}</p>
                <Link to={item.to} className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent hover:underline underline-offset-4">
                  {item.link} <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16 section-padding">
        <div className="max-w-6xl mx-auto">
          <h2 className={heading}>Common questions</h2>
          <dl className="max-w-2xl space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question}>
                <dt className="font-semibold mb-1">{faq.question}</dt>
                <dd className="text-muted-foreground leading-relaxed">{faq.answer}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-12 pt-8 border-t border-border">
            Hiring for a permanent role?{" "}
            <Link to="/#experience" className="font-semibold text-accent underline underline-offset-4">
              See my experience
            </Link>
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
