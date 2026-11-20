"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, ChartNoAxesCombined, Check, Code2, Network } from "lucide-react";
import { skills } from "@/data/skills";
import BackgroundVideo from "@/components/ui/background-video";
import { revealEase, WordsPullUp } from "@/components/ui/words-pull-up";

const categoryIcons: Record<string, typeof Network> = {
  "data-science": Network,
  fintech: ChartNoAxesCombined,
  engineering: Code2,
};

export default function Skills() {
  const reduced = useReducedMotion();
  const entrance = (index: number) => ({
    initial: reduced ? false : { opacity: 0.72, scale: 0.95 },
    whileInView: { opacity: 1, scale: 1 },
    viewport: { once: true },
    transition: { delay: reduced ? 0 : index * 0.15, duration: reduced ? 0 : 0.65, ease: revealEase },
  });

  return (
    <section id="skills" className="relative isolate py-8 md:py-16">
      <div aria-hidden className="bg-noise pointer-events-none absolute inset-0 -z-10 opacity-[0.065]" />
      <div className="container-prose">
        <p className="kicker">Skills</p>
        <h2 className="mt-4 max-w-4xl text-pretty text-4xl leading-[1.04] tracking-[-0.055em] md:text-6xl">
          <WordsPullUp segments={[{ text: "A stack built for financial data products." }]} className="flex flex-wrap gap-x-[0.23em]" />
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-foreground-muted">
          Machine-learning tooling, quantitative pipelines, and full-stack engineering — the layers I work across to ship reliable systems.
        </p>

        <div className="mt-9 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
          <motion.div {...entrance(0)} className="relative isolate flex min-h-72 items-end overflow-hidden rounded-2xl bg-background-panel">
            <BackgroundVideo src="/media/portfolio-skills.mp4" poster="/media/portfolio-skills.jpg" />
            <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent" />
            <a href="#projects" className="relative m-5 flex w-full items-center justify-between gap-2 rounded-sm text-xl tracking-tight focus-ring">
              View projects <ArrowUpRight size={21} aria-hidden />
            </a>
          </motion.div>

          {skills.map(({ id, label, items }, index) => {
            const Icon = categoryIcons[id] ?? Code2;
            return (
              <motion.article key={id} {...entrance(index + 1)} className="rounded-2xl bg-background-panel p-5 lg:p-6">
                <div className="grid h-11 w-11 place-items-center rounded-lg border border-border-soft bg-black/30 text-primary">
                  <Icon size={22} strokeWidth={1.5} aria-hidden />
                </div>
                <h3 className="mt-5 text-xl tracking-tight">{label}</h3>
                <ul className="mt-4 space-y-2.5 border-t border-border-soft pt-4 text-sm">
                  {items.map(({ name, level }) => (
                    <li key={name} className="grid grid-cols-[auto_1fr_auto] items-start gap-2 text-foreground-muted">
                      <Check size={15} className="mt-0.5 text-primary" aria-hidden />
                      <span>{name}</span>
                      <span className="tabular-nums text-foreground-subtle" aria-label={`Skill rating ${level} out of 100`}>{level}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
