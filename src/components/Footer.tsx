import { siteConfig } from "@/lib/site";
import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border-soft bg-background-elevated">
      <div className="container-prose flex flex-col items-start justify-between gap-6 py-10 sm:flex-row sm:items-center">
        <div>
          <Link href="/" className="rounded-sm text-2xl tracking-tight focus-ring">Samarth Kapoor</Link>
          <p className="mt-1 text-sm text-foreground-muted">{siteConfig.role} · Software Engineering</p>
        </div>
        <div className="flex items-center gap-2">
          <Social href={siteConfig.githubUrl} label="GitHub"><Github size={17} aria-hidden /></Social>
          <Social href={siteConfig.linkedinUrl} label="LinkedIn"><Linkedin size={17} aria-hidden /></Social>
          <Social href={`mailto:${siteConfig.email}`} label="Email"><Mail size={17} aria-hidden /></Social>
        </div>
      </div>
      <div className="container-prose">
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-soft py-5 text-sm text-foreground-subtle">
          <span>© {year} Samarth Kapoor · Est. 2026</span>
          <span className="font-serif text-lg italic">with great data comes great responsibility</span>
        </div>
      </div>
    </footer>
  );
}

function Social({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target={href.startsWith("https:") ? "_blank" : undefined}
      rel="noreferrer"
      aria-label={label}
      className="grid h-10 w-10 place-items-center rounded-full border border-border-soft text-foreground-muted transition-colors hover:border-primary/50 hover:text-primary focus-ring"
    >
      {children}
    </a>
  );
}
