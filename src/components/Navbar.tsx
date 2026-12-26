import { useState, useEffect } from "react";
import { Menu, X, Download, GraduationCap, type LucideIcon } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import Monogram from "@/components/Monogram";
import ThemeToggle from "@/components/ThemeToggle";
import { SHOW_CV_DOWNLOAD } from "@/lib/featureFlags";

type NavItem = {
  label: string;
  href: string;
  isRoute?: boolean;
  icon?: LucideIcon;
  badge?: string;
};

const navItems: NavItem[] = [
  { label: "Experience", href: "#experience" },
  { label: "Speaking", href: "/speaking", isRoute: true },
  { label: "Blog", href: "#blog" },
  { label: "100 Days", href: "/100-days", isRoute: true, icon: GraduationCap, badge: "New" },
  { label: "Platform", href: "/platform", isRoute: true },
  { label: "Quality", href: "/qa", isRoute: true },
  { label: "Work with me", href: "/work-with-me", isRoute: true },
];

/** Label markup shared by the desktop nav and the mobile menu. */
function NavLabel({ item, active }: { item: NavItem; active?: boolean }) {
  const Icon = item.icon;
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
      {Icon && <Icon size={14} className={active ? "text-accent" : "text-accent/80"} aria-hidden="true" />}
      {item.label}
      {item.badge && (
        <span className="rounded-full bg-accent px-1.5 py-[3px] text-[9px] font-bold uppercase leading-none tracking-wider text-accent-foreground">
          {item.badge}
        </span>
      )}
    </span>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const hashHref = (hash: string) => (isHome ? hash : `/${hash}`);
  const isActive = (item: NavItem) =>
    Boolean(item.isRoute) && location.pathname.startsWith(item.href);

  const linkColor = (active: boolean) =>
    active
      ? "text-accent"
      : scrolled
        ? "text-muted-foreground"
        : "text-hero-muted";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/90 backdrop-blur-md shadow-sm border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="section-padding">
        <div className="max-w-6xl mx-auto flex items-center justify-between py-4">
          <Link
            to="/"
            aria-label="Moataz Eldebsy, homepage"
            className={`mr-6 shrink-0 transition-colors ${
              scrolled ? "text-foreground" : "text-hero-foreground"
            }`}
          >
            <Monogram className="h-6 w-auto" />
          </Link>

          {/* Desktop */}
          <div className="hidden lg:flex items-center gap-4 xl:gap-6">
            {navItems.map((item) => {
              const active = isActive(item);
              return item.isRoute ? (
                <Link
                  key={item.href}
                  to={item.href}
                  className={`text-sm font-medium transition-colors hover:text-accent ${linkColor(active)}`}
                >
                  <NavLabel item={item} active={active} />
                </Link>
              ) : isHome ? (
                <a
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition-colors hover:text-accent ${linkColor(active)}`}
                >
                  <NavLabel item={item} active={active} />
                </a>
              ) : (
                <Link
                  key={item.href}
                  to={hashHref(item.href)}
                  className={`text-sm font-medium transition-colors hover:text-accent ${linkColor(active)}`}
                >
                  <NavLabel item={item} active={active} />
                </Link>
              );
            })}
            <Link
              to="/#contact"
              className={`px-4 py-2 rounded-lg border border-accent/50 text-sm font-medium transition-colors hover:border-accent hover:text-accent ${
                scrolled ? "text-foreground" : "text-hero-foreground"
              }`}
            >
              Contact
            </Link>
            {SHOW_CV_DOWNLOAD && (
              <a
                href="/Moataz_Eldebsy_CV.pdf"
                download="Moataz_Eldebsy_CV.pdf"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-accent text-accent-foreground text-sm font-medium hover:opacity-90 transition-all"
              >
                <Download size={14} />
                CV
              </a>
            )}

            <ThemeToggle scrolled={scrolled} />
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              scrolled ? "text-foreground" : "text-hero-foreground"
            }`}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-background/95 backdrop-blur-md border-b border-border">
          <div className="flex flex-col gap-1 section-padding py-4">
            {navItems.map((item) => {
              const active = isActive(item);
              return item.isRoute ? (
                <Link
                  key={item.href}
                  to={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`text-sm font-medium py-2 transition-colors hover:text-foreground ${
                    active ? "text-accent" : "text-muted-foreground"
                  }`}
                >
                  <NavLabel item={item} active={active} />
                </Link>
              ) : isHome ? (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-medium text-muted-foreground hover:text-foreground py-2 transition-colors"
                >
                  <NavLabel item={item} />
                </a>
              ) : (
                <Link
                  key={item.href}
                  to={hashHref(item.href)}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-medium text-muted-foreground hover:text-foreground py-2 transition-colors"
                >
                  <NavLabel item={item} />
                </Link>
              );
            })}
            <Link
              to="/#contact"
              onClick={() => setMenuOpen(false)}
              className="text-sm font-medium text-muted-foreground hover:text-foreground py-2 transition-colors"
            >
              Contact
            </Link>
            {SHOW_CV_DOWNLOAD && (
              <a
                href="/Moataz_Eldebsy_CV.pdf"
                download="Moataz_Eldebsy_CV.pdf"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent py-2"
              >
                <Download size={14} />
                Download CV
              </a>
            )}

            <div className="mt-2">
              <ThemeToggle />
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
