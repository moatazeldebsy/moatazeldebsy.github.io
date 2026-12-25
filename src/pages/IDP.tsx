import { Link } from "react-router-dom";
import {
  ArrowLeft,
  Star,
  Github,
  MessageSquare,
  Mail,
  Rocket,
  GitBranch,
  Cloud,
  Activity,
  DollarSign,
  Sparkles,
  Layers,
  AlertTriangle,
  Workflow,
  Wrench,
  Heart,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Update this when the repo URL is shared
const IDP_REPO_URL = "https://github.com/moatazeldebsy/backstage-idp-starter";
const IDP_DISCUSSIONS_URL = `${IDP_REPO_URL}/discussions`;

const problems = [
  {
    icon: AlertTriangle,
    title: "Cognitive overload",
    desc: "Developers juggle Terraform, Kubernetes, CI/CD, observability and security — slowing every change to production.",
  },
  {
    icon: Workflow,
    title: "Snowflake services",
    desc: "Every team wires CI/CD, IaC and monitoring differently. No consistency, no reuse, painful audits.",
  },
  {
    icon: Activity,
    title: "Slow path to prod",
    desc: "Days (or weeks) from 'new service idea' to 'running in production with health checks and dashboards'.",
  },
];

const goldenPath = [
  {
    step: "1",
    title: "Pick a template",
    desc: "Backstage software template — service, web app, ML pipeline, or data job.",
  },
  {
    step: "2",
    title: "Push code",
    desc: "GitHub Actions runs CI, builds container, applies Terraform, deploys to EKS.",
  },
  {
    step: "3",
    title: "Live on EKS",
    desc: "Health checks, Prometheus + Grafana dashboards and on-call wired in by default.",
  },
];

const capabilities = [
  {
    icon: Layers,
    title: "Backstage Portal",
    desc: "Self-service software catalog, templates and TechDocs as the single front door.",
  },
  {
    icon: GitBranch,
    title: "GitOps CI/CD",
    desc: "GitHub Actions + ArgoCD with golden pipelines, policy gates and progressive delivery.",
  },
  {
    icon: Cloud,
    title: "Terraform IaC",
    desc: "Reusable modules for VPC, EKS, IAM, RDS — environments are reproducible by default.",
  },
  {
    icon: Activity,
    title: "Prometheus + Grafana",
    desc: "Pre-wired SLOs, dashboards and alerting from the moment a service is created.",
  },
  {
    icon: DollarSign,
    title: "FinOps Dashboards",
    desc: "Per-team and per-service cost visibility with tagging conventions baked in.",
  },
  {
    icon: Sparkles,
    title: "ML / AI Templates",
    desc: "Golden paths for ML pipelines and LLM apps — same guardrails, same observability.",
  },
];

const techStack: { category: string; tools: string[] }[] = [
  { category: "Cloud", tools: ["AWS", "EKS", "RDS", "S3", "IAM"] },
  { category: "Platform", tools: ["Backstage", "ArgoCD", "Crossplane"] },
  { category: "IaC & CI/CD", tools: ["Terraform", "GitHub Actions", "Helm"] },
  { category: "Observability", tools: ["Prometheus", "Grafana", "Loki", "OpenTelemetry"] },
  { category: "Security & Policy", tools: ["OPA", "Trivy", "Vault"] },
];

export default function IDP() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors mb-8"
          >
            <ArrowLeft size={16} /> Back to Home
          </Link>

          <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-accent/10 text-accent mb-5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            In Development · Open Source
          </span>

          <h1 className="text-3xl md:text-5xl font-bold text-foreground leading-tight mb-5">
            Minimal IDP — a Golden Path on AWS
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-2xl">
            An opinionated, open-source Internal Developer Platform. Pick a
            template, push code, and your service is live on EKS with CI/CD,
            Terraform, health checks and observability pre-wired.
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href={IDP_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-accent text-accent-foreground font-medium hover:opacity-90 transition-opacity"
            >
              <Star size={16} /> Star on GitHub
            </a>
            <a
              href={IDP_DISCUSSIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-border bg-card text-foreground font-medium hover:border-accent hover:text-accent transition-colors"
            >
              <MessageSquare size={16} /> Join Discussions
            </a>
          </div>

          {/* Status strip */}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground border-t border-border pt-6">
            <span className="inline-flex items-center gap-2">
              <Rocket size={14} className="text-accent" /> MVP in progress
            </span>
            <span className="inline-flex items-center gap-2">
              <Github size={14} className="text-accent" /> Open beta TBD
            </span>
            <span className="inline-flex items-center gap-2">
              <Heart size={14} className="text-accent" /> Built in public
            </span>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section className="py-16 md:py-20 px-4 sm:px-6 bg-section-alt">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm font-medium tracking-widest uppercase text-accent mb-3">
            The Problem
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-10 max-w-2xl">
            Shipping a new service shouldn't take weeks.
          </h2>
          <div className="grid md:grid-cols-3 gap-5">
            {problems.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="rounded-2xl border border-border bg-card p-6"
                >
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                    <Icon size={20} className="text-accent" />
                  </div>
                  <h3 className="text-base font-semibold text-foreground mb-2">
                    {p.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Golden Path */}
      <section className="py-16 md:py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <p className="text-sm font-medium tracking-widest uppercase text-accent mb-3">
            The Golden Path
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Template → Code → Live
          </h2>
          <p className="text-muted-foreground max-w-2xl mb-10 leading-relaxed">
            One paved road from idea to production. CI/CD, Terraform, health
            checks and observability are wired in by the platform — not by
            every team, every time.
          </p>

          <div className="grid md:grid-cols-3 gap-5 relative">
            {goldenPath.map((s, i) => (
              <div
                key={s.step}
                className="relative rounded-2xl border border-border bg-card p-6"
              >
                <div className="absolute -top-3 -left-3 w-10 h-10 rounded-xl bg-accent text-accent-foreground flex items-center justify-center font-bold shadow-md">
                  {s.step}
                </div>
                <h3 className="text-base font-semibold text-foreground mt-3 mb-2">
                  {s.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {s.desc}
                </p>
                {i < goldenPath.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 text-accent text-2xl select-none">
                    →
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="py-16 md:py-20 px-4 sm:px-6 bg-section-alt">
        <div className="max-w-6xl mx-auto">
          <p className="text-sm font-medium tracking-widest uppercase text-accent mb-3">
            What's Inside
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-10">
            Six capabilities, one platform
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {capabilities.map((c) => {
              const Icon = c.icon;
              return (
                <div
                  key={c.title}
                  className="rounded-2xl border border-border bg-card p-6 hover:border-accent/40 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                    <Icon size={22} className="text-accent" />
                  </div>
                  <h3 className="text-base font-semibold text-foreground mb-2">
                    {c.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {c.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-16 md:py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-start gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
              <Wrench size={20} className="text-accent" />
            </div>
            <div>
              <p className="text-sm font-medium tracking-widest uppercase text-accent mb-1">
                Architecture
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                Reference tech stack
              </h2>
            </div>
          </div>
          <div className="space-y-5">
            {techStack.map((cat) => (
              <div
                key={cat.category}
                className="rounded-2xl border border-border bg-card p-5 md:p-6"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                  {cat.category}
                </p>
                <div className="flex flex-wrap gap-2">
                  {cat.tools.map((t) => (
                    <span
                      key={t}
                      className="inline-flex items-center px-3 py-1.5 rounded-md bg-secondary/60 text-secondary-foreground text-xs font-medium"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why */}
      <section className="py-16 md:py-20 px-4 sm:px-6 bg-section-alt">
        <div className="max-w-3xl mx-auto">
          <p className="text-sm font-medium tracking-widest uppercase text-accent mb-3">
            Why I'm Building This
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-6">
            Platform engineering, in the open.
          </h2>
          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              I've spent years working across Platform Engineering, Developer
              Experience and Quality Engineering — and the same friction shows
              up everywhere: brilliant teams slowed down by inconsistent
              tooling, undocumented paths to production, and platforms that
              feel more like obstacle courses than products.
            </p>
            <p>
              This project is my attempt to build a small, opinionated IDP in
              public — pairing it with the{" "}
              <Link to="/100-days" className="text-accent hover:underline">
                100 Days of Platform Engineering
              </Link>{" "}
              curriculum so the "why" and the "how" live side by side.
            </p>
          </div>
        </div>
      </section>

      {/* Get Involved */}
      <section className="py-16 md:py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm font-medium tracking-widest uppercase text-accent mb-3">
            Get Involved
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
            Help shape the platform
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Early users, contributors and feedback are exactly what this needs
            right now. Pick the channel that fits.
          </p>

          <div className="grid sm:grid-cols-3 gap-4">
            <a
              href={IDP_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-border bg-card p-6 hover:border-accent hover:shadow-lg transition-all text-left group"
            >
              <Star size={22} className="text-accent mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Star the repo</h3>
              <p className="text-sm text-muted-foreground">
                Follow progress and signal interest.
              </p>
              <span className="text-xs text-accent mt-3 inline-block group-hover:translate-x-1 transition-transform">
                GitHub →
              </span>
            </a>
            <a
              href={IDP_DISCUSSIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-2xl border border-border bg-card p-6 hover:border-accent hover:shadow-lg transition-all text-left group"
            >
              <MessageSquare size={22} className="text-accent mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Open a discussion</h3>
              <p className="text-sm text-muted-foreground">
                Share use cases, gaps, and ideas.
              </p>
              <span className="text-xs text-accent mt-3 inline-block group-hover:translate-x-1 transition-transform">
                Discussions →
              </span>
            </a>
            <Link
              to="/#contact"
              className="rounded-2xl border border-border bg-card p-6 hover:border-accent hover:shadow-lg transition-all text-left group"
            >
              <Mail size={22} className="text-accent mb-3" />
              <h3 className="font-semibold text-foreground mb-1">Subscribe</h3>
              <p className="text-sm text-muted-foreground">
                Get launch + early-access updates.
              </p>
              <span className="text-xs text-accent mt-3 inline-block group-hover:translate-x-1 transition-transform">
                Newsletter →
              </span>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
