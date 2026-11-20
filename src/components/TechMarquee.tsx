"use client";

type Tech = { name: string; slug: string };

// Simple Icons CDN slugs. Rendered as CSS masks so they pick up the theme
// color (and turn emerald on hover) instead of clashing brand colors.
const rowA: Tech[] = [
  { name: "Python", slug: "python" },
  { name: "PyTorch", slug: "pytorch" },
  { name: "scikit-learn", slug: "scikitlearn" },
  { name: "Pandas", slug: "pandas" },
  { name: "NumPy", slug: "numpy" },
  { name: "TypeScript", slug: "typescript" },
  { name: "JavaScript", slug: "javascript" },
  { name: "React", slug: "react" },
  { name: "Next.js", slug: "nextdotjs" },
  { name: "Node.js", slug: "nodedotjs" },
];

const rowB: Tech[] = [
  { name: "PostgreSQL", slug: "postgresql" },
  { name: "Prisma", slug: "prisma" },
  { name: "MongoDB", slug: "mongodb" },
  { name: "Express", slug: "express" },
  { name: "Solidity", slug: "solidity" },
  { name: "Ethereum", slug: "ethereum" },
  { name: "Streamlit", slug: "streamlit" },
  { name: "Socket.IO", slug: "socketdotio" },
  { name: "Tailwind CSS", slug: "tailwindcss" },
  { name: "Vite", slug: "vite" },
];

function LogoMark({ slug }: Tech) {
  return (
    <span
      aria-hidden="true"
      className="block h-6 w-6 shrink-0 bg-foreground-muted transition-colors duration-300 group-hover/pill:bg-primary-400"
      style={{
        WebkitMaskImage: `url(https://cdn.simpleicons.org/${slug})`,
        maskImage: `url(https://cdn.simpleicons.org/${slug})`,
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskSize: "contain",
        maskSize: "contain",
        WebkitMaskPosition: "center",
        maskPosition: "center",
      }}
    />
  );
}

function Row({ items, reverse }: { items: Tech[]; reverse?: boolean }) {
  const row = [...items, ...items];
  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_6%,white_94%,transparent)]">
      <div
        className="flex w-max gap-3 animate-scroll hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:animate-none"
        style={reverse ? ({ "--animation-direction": "reverse" } as React.CSSProperties) : undefined}
      >
        {row.map((t, i) => (
          <span
            key={`${t.slug}-${i}`}
            aria-hidden={i >= items.length ? true : undefined}
            className={`group/pill flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full border border-border-soft bg-background-elevated px-4 py-2 ${i >= items.length ? "motion-reduce:hidden" : ""}`}
          >
            <LogoMark slug={t.slug} name={t.name} />
            <span className="font-mono text-sm text-foreground-muted group-hover/pill:text-primary-500 transition-colors">
              {t.name}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function TechMarquee() {
  return (
    <div className="relative overflow-hidden border-y border-border-soft bg-background-elevated/40 py-6">
      <div className="container-prose mb-4">
        <span className="label-mono">Tools I build with</span>
      </div>
      <div className="space-y-3">
        <Row items={rowA} />
        <Row items={rowB} reverse />
      </div>
    </div>
  );
}
