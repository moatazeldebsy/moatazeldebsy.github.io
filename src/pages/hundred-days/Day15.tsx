import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, Lightbulb, BookOpen, Wrench, ExternalLink } from "lucide-react";
import DayExtra from "@/components/hundred-days/DayExtra";

const apiDocPillars = [
  { title: "Discoverability", desc: "Developers should find any API in your organization through a single search — no asking in Slack." },
  { title: "Accuracy", desc: "Docs generated from code or specs stay accurate. Hand-written docs drift and become dangerous." },
  { title: "Interactivity", desc: "Let developers try APIs directly from the documentation — sandbox environments, try-it-now buttons." },
  { title: "Versioning", desc: "Clear version history, deprecation notices, and migration guides for every breaking change." },
];

const specFormats = [
  { name: "OpenAPI (Swagger)", desc: "The industry standard for REST APIs. Defines endpoints, parameters, request/response schemas, and authentication.", bestFor: "REST APIs" },
  { name: "AsyncAPI", desc: "Like OpenAPI but for event-driven architectures — Kafka, RabbitMQ, WebSockets, and more.", bestFor: "Event-driven APIs" },
  { name: "GraphQL Schema", desc: "Self-documenting by design. Introspection queries expose the full schema and types.", bestFor: "GraphQL APIs" },
  { name: "gRPC / Protobuf", desc: "Protocol Buffers provide strongly-typed service definitions with auto-generated client libraries.", bestFor: "Internal service-to-service" },
];

const tools = [
  { name: "Swagger UI / Redoc", desc: "Render interactive API docs from OpenAPI specs.", url: "https://swagger.io" },
  { name: "Stoplight", desc: "Design-first API platform with visual editor, mocking, and governance.", url: "https://stoplight.io" },
  { name: "GraphiQL", desc: "Interactive IDE for exploring and testing GraphQL APIs.", url: "https://github.com/graphql/graphiql" },
  { name: "Backstage API Docs Plugin", desc: "Surface OpenAPI, AsyncAPI, and GraphQL specs in your developer portal.", url: "https://backstage.io/docs/features/software-catalog/descriptor-format#kind-api" },
];

const bestPractices = [
  "Generate docs from code/specs — never maintain separate documentation",
  "Include runnable examples for every endpoint",
  "Document error codes and their meanings, not just happy paths",
  "Add authentication examples for every auth method you support",
  "Version your APIs explicitly (URL path or header) and document sunset timelines",
  "Surface API docs in your developer portal alongside the owning service",
];

const resources = [
  { label: "OpenAPI Specification", url: "https://spec.openapis.org/oas/latest.html" },
  { label: "AsyncAPI", url: "https://www.asyncapi.com" },
  { label: "API Design Guide (Google)", url: "https://cloud.google.com/apis/design" },
];

export default function Day15() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link to="/100-days/platform" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft size={16} /> Back to Curriculum
          </Link>
          <span className="text-xs text-muted-foreground">Day 15 of 100</span>
        </div>
      </header>

      <article className="py-12 md:py-20 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-medium mb-6">
            Day 15 · Developer Portals & Catalogs
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4 leading-tight">
            API Documentation & Discovery
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed mb-10">
            APIs are the contracts between services. When they're poorly documented or hard to find, integration slows to a crawl. Today we explore how to make APIs discoverable, well-documented, and easy to consume.
          </p>

          <div className="prose prose-neutral dark:prose-invert max-w-none space-y-8">
            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">The Four Pillars of API Documentation</h2>
              <div className="grid gap-3">
                {apiDocPillars.map((p) => (
                  <div key={p.title} className="p-4 rounded-xl bg-secondary/50 border border-border">
                    <h4 className="text-sm font-semibold text-foreground mb-1">{p.title}</h4>
                    <p className="text-sm text-muted-foreground">{p.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">API Specification Formats</h2>
              <div className="space-y-3">
                {specFormats.map((s) => (
                  <div key={s.name} className="p-4 rounded-xl bg-card border border-border">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-semibold text-foreground">{s.name}</h4>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-accent/10 text-accent">{s.bestFor}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{s.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <div className="flex items-center gap-2 mb-3">
                <Wrench size={18} className="text-accent" />
                <h2 className="text-xl font-semibold text-foreground">Tools</h2>
              </div>
              <div className="grid gap-3">
                {tools.map((t) => (
                  <div key={t.name} className="p-4 rounded-xl bg-card border border-border">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-semibold text-foreground">{t.name}</h4>
                      <a href={t.url} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline"><ExternalLink size={13} /></a>
                    </div>
                    <p className="text-sm text-muted-foreground">{t.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-xl font-semibold text-foreground mb-3">Best Practices</h2>
              <ul className="space-y-2">
                {bestPractices.map((bp, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                    <span className="text-accent mt-0.5">→</span> {bp}
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <div className="flex items-center gap-2 mb-3">
                <BookOpen size={18} className="text-accent" />
                <h2 className="text-xl font-semibold text-foreground">Resources</h2>
              </div>
              <ul className="space-y-2">
                {resources.map((r) => (
                  <li key={r.url}>
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline">
                      <ExternalLink size={13} /> {r.label}
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            <DayExtra day={15} />

            <div className="flex items-start gap-3 p-4 rounded-xl bg-accent/5 border border-accent/10">
              <Lightbulb size={18} className="text-accent shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-1">Today's Action Item</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Pick 3 of your organization's most-used internal APIs. Do they have OpenAPI specs? Are those specs accurate and up-to-date? If not, generate a spec from the code and add it to your portal. Measure how long it takes a new developer to find and understand each API.
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between mt-12 pt-8 border-t border-border">
            <Link to="/100-days/day/14" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft size={16} /> Day 14
            </Link>
            <Link to="/100-days/day/16" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Day 16 <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </article>

      <footer className="py-8 px-4 sm:px-6 border-t border-border">
        <div className="max-w-3xl mx-auto text-center">
          <Link to="/" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
            ← Back to homepage
          </Link>
        </div>
      </footer>
    </div>
  );
}
