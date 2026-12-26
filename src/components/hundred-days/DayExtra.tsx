import { ExternalLink } from "lucide-react";
import CodeBlock from "@/components/hub/CodeBlock";
import { platformExtras } from "@/data/platformExtras";

/** A ready-to-use template or example and more free resources for one Platform day. */
export default function DayExtra({ day }: { day: number }) {
  const { heading, body, code, resources } = platformExtras[day];
  return (
    <>
      <section>
        <h2 className="text-xl font-semibold text-foreground mb-3">{heading}</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">{body}</p>
        <div className="not-prose">
          <CodeBlock code={code.code} language={code.language} />
        </div>
      </section>
      <section>
        <h2 className="text-xl font-semibold text-foreground mb-3">More Free Resources</h2>
        <ul className="space-y-2">
          {resources.map((r) => (
            <li key={r.url}>
              <a href={r.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-accent hover:underline">
                <ExternalLink size={13} />
                {r.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
