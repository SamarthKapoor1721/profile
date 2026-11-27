"use client";

import { useInView } from "framer-motion";
import { useRef, type CSSProperties } from "react";
import styles from "./TechStack.module.css";

const tools = [
  ["React", "react"],
  ["Next.js", "nextdotjs"],
  ["TypeScript", "typescript"],
  ["Python", "python"],
  ["FastAPI", "fastapi"],
  ["JavaScript", "javascript"],
  ["Tailwind CSS", "tailwindcss"],
  ["Java", "openjdk"],
  ["scikit-learn", "scikitlearn"],
  ["Pandas", "pandas"],
  ["NumPy", "numpy"],
  ["Streamlit", "streamlit"],
  ["Node.js", "nodedotjs"],
  ["Express", "express"],
  ["PostgreSQL", "postgresql"],
  ["Prisma", "prisma"],
  ["MongoDB", "mongodb"],
  ["Git", "git"],
  ["Solidity", "solidity"],
  ["Ethereum", "ethereum"],
];

function LogoReels({ columns, className }: { columns: number; className: string }) {
  return (
    <div
      tabIndex={0}
      role="group"
      aria-label="Scrolling tools"
      className={`${styles.reels} focus-ring ${className}`}
    >
      {Array.from({ length: columns }, (_, column) => {
        const entries = tools.filter((_, index) => index % columns === column);
        return (
          <div key={column} className={styles.viewport}>
            <ul role="list" className={styles.track} style={{ animationDelay: `${column}s` }}>
              {[...entries, entries[0]].map(([name, slug], index) => {
                const duplicate = index === entries.length;
                return (
                  <li
                    key={duplicate ? `${slug}-loop` : slug}
                    aria-hidden={duplicate || undefined}
                    className={`${styles.tool} flex items-center justify-center gap-2 px-1 text-sm font-bold tracking-tight md:gap-2.5 md:text-base lg:text-lg ${duplicate ? "motion-reduce:hidden" : ""}`}
                  >
                    <span
                      aria-hidden="true"
                      className="size-6 shrink-0 bg-current [mask:var(--tool-logo)_center/contain_no-repeat] lg:size-8"
                      style={{ "--tool-logo": `url(https://cdn.simpleicons.org/${slug})` } as CSSProperties}
                    />
                    <span>{name}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </div>
  );
}

export default function TechStack() {
  const section = useRef<HTMLElement>(null);
  const inView = useInView(section, { amount: 0.25 });

  return (
    <section
      ref={section}
      aria-labelledby="tech-stack-heading"
      className={`${styles.section} relative isolate overflow-hidden border-y border-white/10 text-white`}
      data-in-view={inView}
    >
      <div className="noise-overlay pointer-events-none absolute inset-0 -z-10 opacity-20" aria-hidden />
      <div className="container-prose pb-4 pt-7 md:pb-6 md:pt-10">
        <h2 id="tech-stack-heading" className="text-xs font-bold uppercase tracking-[0.18em] text-slate-200">
          Tools I build with
        </h2>
        <LogoReels columns={2} className="grid grid-cols-2 md:hidden" />
        <LogoReels columns={5} className="hidden md:grid md:grid-cols-5" />
      </div>
    </section>
  );
}
