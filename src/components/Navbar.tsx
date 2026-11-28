"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { RandomLetterSwap } from "@/components/ui/random-letter-swap";
import { useCommandPalette } from "@/components/ui/command-palette";
import { Menu, Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar({ hasResume }: { hasResume: boolean }) {
  const home = usePathname() === "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const { open } = useCommandPalette();

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const navigationLinks = (mobile = false) =>
    links.map(({ href, label }) => (
      <Link
        key={href}
        href={home ? href : `/${href}`}
        onClick={() => setMenuOpen(false)}
        className={cn("rounded-sm text-foreground/80 transition-colors hover:text-foreground focus-ring", mobile && "px-4 py-2.5")}
      >
        <RandomLetterSwap label={label} />
      </Link>
    ));

  const resumeLink = (className: string) => (
    <a
      href={siteConfig.resumeUrl}
      download={siteConfig.resumeFilename}
      onClick={() => setMenuOpen(false)}
      className={cn("focus-ring rounded-full border border-foreground/20 px-3 py-2 text-sm text-foreground/85 hover:text-foreground", className)}
    >
      Résumé
    </a>
  );

  return (
    <header className="portfolio-nav">
      <div className="portfolio-nav-bar">
        <Link href={home ? "#hero" : "/"} onClick={() => setMenuOpen(false)} className="rounded-sm text-sm font-bold tracking-tight focus-ring" aria-label="Samarth Kapoor home" data-portfolio-brand>
          SK<span aria-hidden className="ml-0.5 text-foreground-muted">.</span>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-5 text-sm md:flex lg:gap-8">
          {navigationLinks()}
        </nav>
        <div className="flex items-center gap-2">
          {hasResume && resumeLink("hidden md:inline-flex")}
          <button
            type="button"
            onClick={() => { setMenuOpen(false); open(); }}
            className="grid h-9 w-9 place-items-center rounded-full border border-foreground/20 text-foreground-muted transition-colors hover:text-foreground focus-ring"
            aria-label="Open command palette"
            title="Search (Ctrl or ⌘ + K)"
          >
            <Search size={16} aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="grid h-9 w-9 place-items-center rounded-full border border-foreground/20 text-foreground-muted transition-colors hover:text-foreground focus-ring md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X size={18} aria-hidden /> : <Menu size={18} aria-hidden />}
          </button>
        </div>
      </div>
      <nav id="mobile-navigation" aria-label="Mobile navigation" hidden={!menuOpen} className="portfolio-mobile-nav md:!hidden">
        {navigationLinks(true)}
        {hasResume && resumeLink("m-2")}
      </nav>
    </header>
  );
}
