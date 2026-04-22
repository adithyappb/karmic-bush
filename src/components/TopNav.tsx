import { useEffect, useState } from "react";
import { Sparkles, Github } from "lucide-react";

const links = [
  { href: "#theory", label: "Theory" },
  { href: "#laws", label: "Laws" },
  { href: "#civilizations", label: "Civilizations" },
  { href: "#flow", label: "Flow Maps" },
];

const TopNav = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? "py-2" : "py-4"
      }`}
    >
      <div
        className={`mx-auto max-w-6xl px-4 transition-all duration-300 ${
          scrolled ? "" : ""
        }`}
      >
        <nav
          className={`flex items-center justify-between rounded-2xl px-4 md:px-5 py-2.5 transition-all duration-300 ${
            scrolled ? "glass-strong shadow-lg" : "bg-transparent"
          }`}
        >
          <a href="#top" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-kb-ember flex items-center justify-center glow-gold">
              <Sparkles className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-foreground tracking-wide">
              Karmic<span className="text-gradient-gold">Bush</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-1">
            {links.map(l => (
              <a
                key={l.href}
                href={l.href}
                className="px-3 py-1.5 text-sm font-heading tracking-wide text-muted-foreground hover:text-foreground rounded-lg hover:bg-muted/40 transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>

          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-heading text-foreground btn-ghost-glass"
          >
            <Github className="w-4 h-4" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
        </nav>
      </div>
    </header>
  );
};

export default TopNav;
