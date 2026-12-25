import { Link } from "react-router-dom";
import headshot from "@/assets/moataz-avatar.webp";

/** One line below the title of the 100 Days pages. */
export function TaughtBy() {
  return (
    <p className="mt-8 inline-flex items-center gap-3 text-left text-sm text-muted-foreground">
      <img src={headshot} alt="" width={44} height={44} className="h-11 w-11 shrink-0 rounded-full ring-2 ring-accent" />
      <span>
        Taught by <Link to="/" className="font-semibold text-foreground underline decoration-accent underline-offset-4 hover:text-accent">Moataz Eldebsy</Link>
        <br />
        Engineering Manager and author of the Mobile DevOps Playbook
      </span>
    </p>
  );
}

/** Below every lesson. */
export default function AuthorNote() {
  return (
    <aside aria-label="About the author" className="px-4 sm:px-6 py-12 bg-section-alt border-t border-border">
      <div className="max-w-3xl mx-auto flex flex-col sm:flex-row sm:items-center gap-5">
        <img src={headshot} alt="Moataz Eldebsy" width={80} height={80} loading="lazy" className="h-20 w-20 shrink-0 rounded-full ring-2 ring-accent" />
        <div>
          <p className="text-lg font-semibold text-foreground mb-1">Written by Moataz Eldebsy</p>
          <p className="text-sm text-muted-foreground leading-relaxed mb-3">
            I'm an Engineering Manager in Berlin. I lead two platform teams at Aviv Group and wrote the Mobile DevOps
            Playbook.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-accent">
            <Link to="/" className="hover:underline underline-offset-4">More about me</Link>
            <a href="https://www.linkedin.com/in/moataz-nabil/" target="_blank" rel="noopener noreferrer" className="hover:underline underline-offset-4">
              Connect on LinkedIn
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
}
