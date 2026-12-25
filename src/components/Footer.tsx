import Monogram from "@/components/Monogram";

export default function Footer() {
  return (
    <footer className="py-8 section-padding bg-hero border-t border-hero-muted/10">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-hero-muted text-xs">
        <Monogram className="h-5 w-auto text-hero-foreground" />
        <p>© {new Date().getFullYear()} Moataz Eldebsy. All rights reserved.</p>
        <p>Engineering Manager · Berlin</p>
      </div>
    </footer>
  );
}
