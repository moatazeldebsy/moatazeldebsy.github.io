import { useMemo, useState } from "react";
import { ExternalLink, Mail, Mic, Users, BookOpen, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { learning, learningTypes, type LearningResource } from "@/data/hub/learning";

const iconFor = (type: LearningResource["type"]) => {
  switch (type) {
    case "Newsletter": return Mail;
    case "Podcast": return Mic;
    case "Community": return Users;
    case "Book": return BookOpen;
    case "Course": return GraduationCap;
  }
};

export default function LearningTab() {
  const [type, setType] = useState<(typeof learningTypes)[number]>("All");

  const filtered = useMemo(() => {
    return learning.filter((l) => type === "All" || l.type === type);
  }, [type]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {learningTypes.map((t) => (
          <button
            key={t}
            onClick={() => setType(t)}
            className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
              type === t
                ? "bg-accent text-accent-foreground border-accent"
                : "border-border text-muted-foreground hover:text-foreground hover:border-accent/40"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((item) => {
          const Icon = iconFor(item.type);
          const isInternal = item.url.startsWith("/");
          return (
            <a
              key={item.title}
              href={item.url}
              target={isInternal ? undefined : "_blank"}
              rel={isInternal ? undefined : "noopener noreferrer"}
              className="group p-5 rounded-xl bg-card border border-border hover:border-accent/40 transition-all hover:shadow-lg hover:shadow-accent/5 flex flex-col gap-3"
            >
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Icon size={18} className="text-accent" />
                </div>
                <ExternalLink size={12} className="text-muted-foreground" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground group-hover:text-accent transition-colors">
                  {item.title}
                </h3>
                {item.author && (
                  <p className="text-[11px] text-muted-foreground mt-0.5">by {item.author}</p>
                )}
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed flex-1">{item.description}</p>
              <Badge variant="secondary" className="text-[10px] self-start">{item.type}</Badge>
            </a>
          );
        })}
      </div>
    </div>
  );
}
