import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { cheatsheets, cheatsheetCategories } from "@/data/hub/cheatsheets";

export default function CheatSheetsTab() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cheatsheets.filter((c) => {
      const matchesCat = category === "All" || c.category === category;
      const matchesQuery =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q);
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
            placeholder="Search cheat sheets…"
            className="pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {["All", ...cheatsheetCategories].map((cat) => (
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
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((sheet) => (
          <Link
            key={sheet.slug}
            to={`/hub/cheatsheets/${sheet.slug}`}
            className="text-left p-5 rounded-xl bg-card border border-border hover:border-accent/40 transition-all hover:shadow-lg hover:shadow-accent/5 flex flex-col gap-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-2xl">{sheet.icon ?? "📄"}</span>
              <Badge variant="secondary" className="text-[10px]">{sheet.category}</Badge>
            </div>
            <h3 className="text-base font-semibold text-foreground">{sheet.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{sheet.description}</p>
          </Link>
        ))}
        {filtered.length === 0 && (
          <p className="text-sm text-muted-foreground col-span-full text-center py-12">
            No cheat sheets match your search.
          </p>
        )}
      </div>
    </div>
  );
}
