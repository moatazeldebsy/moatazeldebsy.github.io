import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";

interface CodeBlockProps {
  code: string;
  language?: string;
}

export default function CodeBlock({ code, language }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* noop */
    }
  };

  return (
    <div className="relative group rounded-lg border border-border bg-muted/40 overflow-hidden">
      {language && (
        <div className="absolute top-2 left-3 text-[10px] font-mono uppercase tracking-wider text-muted-foreground">
          {language}
        </div>
      )}
      <Button
        type="button"
        size="sm"
        variant="ghost"
        onClick={handleCopy}
        className="absolute top-1.5 right-1.5 h-7 px-2 text-xs opacity-0 group-hover:opacity-100 transition-opacity"
        aria-label="Copy code"
      >
        {copied ? <Check size={14} className="text-accent" /> : <Copy size={14} />}
        <span className="ml-1">{copied ? "Copied" : "Copy"}</span>
      </Button>
      <pre className="p-4 pt-7 text-sm overflow-x-auto font-mono text-foreground/90 leading-relaxed">
        <code>{code}</code>
      </pre>
    </div>
  );
}
