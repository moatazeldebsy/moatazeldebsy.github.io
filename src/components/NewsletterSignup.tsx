import { Mail } from "lucide-react";

export default function NewsletterSignup({ isVisible }: { isVisible: boolean }) {
  return (
    <div
      className={`mt-14 pt-10 border-t border-border ${
        isVisible ? "animate-fade-up" : "opacity-0"
      }`}
      style={{ animationDelay: "0.5s" }}
    >
      <div className="text-center">
        <div className="inline-flex items-center gap-2 mb-2">
          <Mail size={18} className="text-accent" />
          <h3 className="text-lg font-semibold text-foreground">Stay in the loop</h3>
        </div>
        <p className="text-sm text-muted-foreground mb-5 max-w-md mx-auto">
          Get notified when I publish new articles on engineering leadership, testing, and DevOps.
        </p>
        <a
          href="https://moataznabil.substack.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center h-10 px-5 rounded-md bg-accent text-accent-foreground text-sm font-medium hover:bg-accent/90 transition-colors"
        >
          Subscribe on Substack
        </a>
      </div>
    </div>
  );
}
