import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  Smartphone,
  Layers,
  GitBranch,
  Gauge,
  Sparkles,
  ShieldCheck,
  AlertTriangle,
  Workflow,
  Activity,
  Target,
  Wrench,
  GraduationCap,
  MessageSquare,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const BOOK_URL =
  "https://www.packtpub.com/en-us/product/mobile-devops-playbook-9781803242552";

const problems = [
  {
    icon: AlertTriangle,
    title: "Slow, brittle E2E suites",
    desc: "Hours-long pipelines, flaky tests, releases blocked while everyone re-runs the build.",
  },
  {
    icon: Workflow,
    title: "“Works on my service” bugs",
    desc: "Integration breakages discovered in staging — or worse, production — because contracts drift.",
  },
  {
    icon: Smartphone,
    title: "Mobile fragmentation",
    desc: "Hundreds of device/OS/network combinations, fragile UI tests, and slow feedback on every PR.",
  },
];

const pillars = [
  {
    icon: Target,
    title: "Test Strategy & Pyramid",
    bullets: [
      "Shift-left, risk-based testing",
      "70/20/10 unit / integration / E2E balance",
      "Exploratory charters for the unknown unknowns",
      "Quality coaching across squads",
    ],
  },
  {
    icon: Wrench,
    title: "Frameworks & Tooling",
    bullets: [
      "Playwright, Mobilewright, Selenium",
      "RestAssured, Postman / Newman",
      "k6, JMeter for load",
      "Pact for contract testing",
    ],
  },
  {
    icon: Smartphone,
    title: "Mobile Test Automation",
    bullets: [
      "Appium, Espresso, XCUITest, Detox, Maestro",
      "BrowserStack & Sauce Labs device farms",
      "Visual regression for native + web",
      "Resilient locators and fast feedback",
    ],
  },
  {
    icon: GitBranch,
    title: "Contract Testing & Quality Gates",
    bullets: [
      "Consumer-driven contracts with Pact",
      "can-i-deploy gates before promotion",
      "Coverage, mutation & a11y gates in CI",
      "Flaky test quarantine within 24h",
    ],
  },
  {
    icon: Gauge,
    title: "Performance & Reliability",
    bullets: [
      "k6 / JMeter / Gatling load profiles",
      "SLO-driven performance budgets",
      "Chaos engineering with Chaos Mesh",
      "Resilience testing in CI",
    ],
  },
  {
    icon: Sparkles,
    title: "AI in Testing",
    bullets: [
      "AI-assisted test generation",
      "Self-healing locators & selectors",
      "Predictive flakiness detection",
      "LLM-powered test review & triage",
    ],
  },
];

const proof = [
  { title: "Author", text: "Mobile DevOps Playbook, published by Packt" },
  { title: "Instructor", text: "4 courses on Test Automation University" },
  { title: "Practitioner", text: "Quality engineering at Zalando, Delivery Hero and Aviv Group" },
];

const tools = [
  "Playwright",
  "Mobilewright",
  "Selenium",
  "Appium",
  "Espresso",
  "XCUITest",
  "Detox",
  "Maestro",
  "RestAssured",
  "Pact",
  "k6",
  "JMeter",
  
  "Newman",
  "Cucumber",
  "Testcontainers",
  "Chaos Mesh",
  "ZAP",
];

const outcomes = [
  { metric: "↓ 60%", label: "Test feedback time", desc: "From hours to under 10 minutes per PR." },
  { metric: "< 15%", label: "Change failure rate", desc: "Contract gates catch breaks before merge." },
  { metric: "↓ 40%", label: "Mean time to recovery", desc: "Better signal, faster triage, fewer regressions." },
  { metric: "↑ 3×", label: "Deployment frequency", desc: "Confidence to ship multiple times per day." },
];

const workWithMe = [
  {
    icon: BookOpen,
    title: "100 Days of Quality Engineering",
    desc: "Free, structured 100-day path: test strategy, automation, API & contract testing, mobile, performance, security, AI in testing and quality leadership.",
    href: "/100-days/qa",
    cta: "Start the journey",
  },
  {
    icon: MessageSquare,
    title: "Mentoring and consultation",
    desc: "1:1 mentoring for engineers and new managers, and a second opinion for teams on test strategy, CI/CD and quality gates.",
    href: "/work-with-me",
    cta: "See how I can help",
  },
];

export default function QualityEngineering() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            <ShieldCheck size={14} />
            Quality Engineering · Built into the Platform
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground mb-6 leading-[1.1]">
            Quality engineered into every commit
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed mb-8">
            Shift-left testing, contract-driven confidence, AI-assisted automation and
            mobile-first quality — wired into golden paths so teams ship faster without
            breaking trust.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
            <a
              href="#pillars"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent text-accent-foreground text-sm font-medium hover:opacity-90 transition-opacity"
            >
              Explore the playbook <ArrowRight size={16} />
            </a>
            <a
              href={BOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-foreground text-sm font-medium hover:bg-card transition-colors"
            >
              <BookOpen size={16} /> Mobile DevOps Playbook
            </a>
            <Link
              to="/#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border text-foreground text-sm font-medium hover:bg-card transition-colors"
            >
              <MessageSquare size={16} /> Talk to me
            </Link>
          </div>
          <dl className="grid sm:grid-cols-3 gap-6 pt-8 border-t border-border text-left sm:text-center">
            {proof.map((item) => (
              <div key={item.title}>
                <dt className="text-sm font-semibold text-accent mb-1">{item.title}</dt>
                <dd className="text-base text-foreground leading-snug">{item.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Problems */}
      <section className="py-16 px-4 sm:px-6 bg-card/30">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-10 text-center">
            The quality problem
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            {problems.map((p) => (
              <div
                key={p.title}
                className="p-6 rounded-2xl bg-card border border-border"
              >
                <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-4">
                  <p.icon size={18} />
                </div>
                <h3 className="text-base font-semibold text-foreground mb-2">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capability pillars */}
      <section id="pillars" className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
              Capability pillars
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Six areas I build, coach and consult on — from strategy down to the test runner.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {pillars.map((p) => (
              <div
                key={p.title}
                className="p-6 rounded-2xl bg-card border border-border hover:border-accent/40 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-4">
                  <p.icon size={18} />
                </div>
                <h3 className="text-base font-semibold text-foreground mb-3">{p.title}</h3>
                <ul className="space-y-1.5">
                  {p.bullets.map((b) => (
                    <li
                      key={b}
                      className="text-sm text-muted-foreground flex items-start gap-2"
                    >
                      <span className="text-accent mt-0.5">·</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools grid */}
      <section className="py-16 px-4 sm:px-6 bg-card/30">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
              Frameworks I work with
            </h2>
            <p className="text-muted-foreground">
              Battle-tested across web, mobile, API and performance.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {tools.map((t) => (
              <span
                key={t}
                className="px-4 py-2 rounded-lg bg-card border border-border text-sm text-foreground"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
              Outcomes that matter
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              DORA-aligned outcomes the business cares about, not vanity test counts.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {outcomes.map((o) => (
              <div
                key={o.label}
                className="p-6 rounded-2xl bg-card border border-border"
              >
                <div className="text-3xl font-bold text-accent mb-2">{o.metric}</div>
                <div className="text-sm font-semibold text-foreground mb-1">{o.label}</div>
                <p className="text-xs text-muted-foreground leading-relaxed">{o.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Book callout */}
      <section className="py-16 px-4 sm:px-6 bg-card/30">
        <div className="max-w-4xl mx-auto">
          <div className="rounded-2xl border border-border bg-card p-6 md:p-8 flex flex-col md:flex-row gap-6 items-start md:items-center">
            <div className="w-16 h-16 rounded-xl bg-accent/10 text-accent flex items-center justify-center shrink-0">
              <BookOpen size={28} />
            </div>
            <div className="flex-1">
              <div className="text-xs uppercase tracking-wider text-accent font-semibold mb-2">
                Featured · Authored
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-foreground mb-2">
                Mobile DevOps Playbook
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                End-to-end mobile DevOps and quality practices — CI/CD, test automation,
                release engineering and observability for iOS and Android at scale.
              </p>
            </div>
            <a
              href={BOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent text-accent-foreground text-sm font-medium hover:opacity-90 transition-opacity shrink-0"
            >
              Read the book <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Work with me */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
              Work with me
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Start with the free 100-day path, or get in touch.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {workWithMe.map((w) => (
              <Link
                key={w.title}
                to={w.href}
                className="group p-6 rounded-2xl bg-card border border-border hover:border-accent/40 transition-colors block"
              >
                <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center mb-4">
                  <w.icon size={18} />
                </div>
                <h3 className="text-base font-semibold text-foreground mb-2">{w.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-4">{w.desc}</p>
                <span className="inline-flex items-center gap-1 text-sm text-accent group-hover:gap-2 transition-all">
                  {w.cta} <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
