import { useMemo, useState } from "react";
import { Search, ExternalLink } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { tools, toolCategories } from "@/data/hub/tools";

// Logos too dark to see on the dark theme; shown in white there.
const DARK_LOGOS = ["GitHub Actions", "CircleCI", "Helm", "Trivy", "GitHub Copilot"];

export default function ToolsTab() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tools.filter((t) => {
      const matchesCat = category === "All" || t.category === category;
      const matchesQuery =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, category]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-3 md:items-center">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools…"
            className="pl-9"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {toolCategories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
              category === cat
                ? "bg-accent text-accent-foreground border-accent"
                : "border-border text-muted-foreground hover:text-foreground hover:border-accent/40"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((tool) => (
          <a
            key={tool.name}
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group p-5 rounded-xl bg-card border border-border hover:border-accent/40 transition-all hover:shadow-lg hover:shadow-accent/5 flex flex-col gap-3"
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-muted/40 flex items-center justify-center shrink-0">
                {tool.logo ? (
                  <img
                    src={tool.logo}
                    alt=""
                    className={`w-6 h-6 object-contain ${DARK_LOGOS.includes(tool.name) ? "dark:brightness-0 dark:invert" : ""}`}
                    loading="lazy"
                  />
                ) : (
                  <span className="text-xl">{tool.emoji ?? "🧩"}</span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-foreground group-hover:text-accent transition-colors truncate">
                    {tool.name}
                  </h3>
                  <ExternalLink size={12} className="text-muted-foreground shrink-0" />
                </div>
                <Badge variant="secondary" className="text-[10px] mt-1">{tool.category}</Badge>
              </div>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">{tool.description}</p>
          </a>
        ))}
        {filtered.length === 0 && (
          <p className="text-sm text-muted-foreground col-span-full text-center py-12">
            No tools match your search.
          </p>
        )}
      </div>
    </div>
  );
}
