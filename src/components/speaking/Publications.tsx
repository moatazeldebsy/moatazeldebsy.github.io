import { ExternalLink } from "lucide-react";
import { publications } from "@/data/talks";

export default function Publications() {
  return (
    <ul className="grid md:grid-cols-3 gap-6">
      {publications.map((pub, i) => (
        <li key={i}>
          <a
            href={pub.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block pl-4 border-l-2 border-border hover:border-accent transition-colors"
          >
            <p className="text-xs font-medium text-accent uppercase tracking-wide">{pub.label}</p>
            <p className="text-sm text-foreground mt-0.5 group-hover:text-accent transition-colors">
              {pub.title}
              <ExternalLink size={12} className="inline ml-1.5 opacity-0 group-hover:opacity-100 transition-opacity" />
            </p>
          </a>
        </li>
      ))}
    </ul>
  );
}
