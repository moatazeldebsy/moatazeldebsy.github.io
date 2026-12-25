import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, Copy, Link2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import CodeBlock from "@/components/hub/CodeBlock";
import { cheatsheets } from "@/data/hub/cheatsheets";

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function CheatSheetDetail() {
  const { slug } = useParams<{ slug: string }>();
  const sheet = cheatsheets.find((c) => c.slug === slug);
  const [copiedAnchor, setCopiedAnchor] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const hash = window.location.hash.slice(1);
    if (hash) {
      requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }, [slug]);

  if (!sheet) {
    return (
      <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center px-4 gap-4">
        <h1 className="text-2xl font-semibold">Cheat sheet not found</h1>
        <Link to="/hub" className="text-accent hover:underline inline-flex items-center gap-2">
          <ArrowLeft size={16} /> Back to Hub
        </Link>
      </div>
    );
  }

  const copyAnchor = async (id: string) => {
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopiedAnchor(id);
      setTimeout(() => setCopiedAnchor(null), 1500);
    } catch {
      /* noop */
    }
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="bg-card border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4">
          <Link
            to="/hub"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Hub
          </Link>
        </div>
      </header>

      <section className="py-10 md:py-14 px-4 sm:px-6 bg-gradient-to-b from-accent/5 to-background">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-start gap-4">
            <div className="text-4xl md:text-5xl">{sheet.icon ?? "📄"}</div>
            <div className="space-y-2">
              <Badge variant="secondary" className="text-[10px]">{sheet.category}</Badge>
              <h1 className="text-3xl md:text-4xl font-bold leading-tight">{sheet.title}</h1>
              <p className="text-base md:text-lg text-muted-foreground max-w-3xl">
                {sheet.description}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 pb-20">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[220px_1fr] gap-10">
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold mb-3">
                On this page
              </p>
              <nav className="flex flex-col gap-1.5 text-sm border-l border-border">
                {sheet.sections.map((section) => {
                  const id = slugify(section.heading);
                  return (
                    <a
                      key={id}
                      href={`#${id}`}
                      className="px-3 py-1 -ml-px border-l border-transparent hover:border-accent text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {section.heading}
                    </a>
                  );
                })}
              </nav>
            </div>
          </aside>

          <div className="space-y-10 min-w-0">
            {sheet.sections.map((section) => {
              const id = slugify(section.heading);
              return (
                <section key={id} id={id} className="scroll-mt-24 space-y-3">
                  <div className="flex items-center justify-between gap-3 group">
                    <h2 className="text-xl md:text-2xl font-semibold flex items-center gap-2">
                      <a
                        href={`#${id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          copyAnchor(id);
                        }}
                        aria-label={`Copy link to ${section.heading}`}
                        className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-accent transition-opacity"
                      >
                        {copiedAnchor === id ? <Check size={16} className="text-accent" /> : <Link2 size={16} />}
                      </a>
                      {section.heading}
                    </h2>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => navigator.clipboard.writeText(section.code)}
                      className="text-xs"
                    >
                      <Copy size={14} className="mr-1" /> Copy section
                    </Button>
                  </div>
                  <CodeBlock code={section.code} language={section.language} />
                </section>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
