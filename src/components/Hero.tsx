"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import BackgroundVideo from "@/components/ui/background-video";
import { revealEase, WordsPullUp } from "@/components/ui/words-pull-up";
import { siteConfig } from "@/lib/site";

const stats = [
  { label: "Forecast accuracy", value: "92%" },
  { label: "Risk model AUC", value: "0.84" },
  { label: "Inference latency", value: "<50ms" },
  { label: "Corridors modeled", value: "12" },
];

export default function Hero() {
  const reduced = useReducedMotion();

  return (
    <section id="hero" aria-label="Introduction" className="px-3 pt-3 sm:px-4 sm:pt-4 md:px-6 md:pt-6">
      <div className="hero-frame">
        <BackgroundVideo src="/media/portfolio-hero.mp4" poster="/media/portfolio-hero.jpg" aboveFold />
        <div aria-hidden className="noise-overlay pointer-events-none absolute inset-0 opacity-70 mix-blend-overlay" />
        <div aria-hidden className="hero-shade pointer-events-none absolute inset-0" />
        <div className="hero-layout">
          <div className="min-w-0">
            <p className="hero-availability mb-6 sm:mb-7">Available for AI and fintech roles</p>
            <h1 className="hero-title">
              <WordsPullUp
                segments={[{ text: siteConfig.name, className: "relative block w-fit" }]}
                showAsterisk
                enterOnLoad
                className="block"
              />
            </h1>
          </div>

          <motion.div
            initial={{ y: 20, opacity: 0.8 }}
            animate={{ y: 0, opacity: 1 }}
            transition={reduced ? { duration: 0 } : { duration: 0.65, delay: 0.5, ease: revealEase }}
            className="hero-summary"
          >
            <p className="text-lg font-bold leading-snug text-foreground">AI Product Manager · Data Science &amp; Fintech</p>
            <p className="mt-3 max-w-sm text-base leading-relaxed text-foreground/80">
              I build intelligent money infrastructure — pairing agentic ML pipelines with payments and market-structure expertise to ship data products that are measured, not guessed.
            </p>
            <motion.div
              initial={{ y: 16, opacity: 0.8 }}
              animate={{ y: 0, opacity: 1 }}
              transition={reduced ? { duration: 0 } : { duration: 0.65, delay: 0.7, ease: revealEase }}
              className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3"
            >
              <a href="#projects" className="hero-cta group focus-ring">
                View projects
                <span><ArrowRight size={18} aria-hidden /></span>
              </a>
              <a href="#contact" className="rounded-sm text-sm text-foreground/85 underline decoration-foreground/35 underline-offset-4 hover:text-foreground focus-ring">Get in touch</a>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <div className="mx-auto flex max-w-[1440px] items-center gap-6 border-b border-foreground/10 px-2 py-7 sm:px-5 md:py-9">
        <a href="#about" aria-label="Scroll to About" className="hidden h-10 w-10 shrink-0 place-items-center rounded-full border border-foreground/20 text-foreground-muted transition-colors hover:text-foreground focus-ring md:grid">
          <ArrowDown size={18} aria-hidden />
        </a>
        <dl className="grid w-full grid-cols-2 gap-y-5 sm:grid-cols-4">
          {stats.map(({ label, value }) => (
            <div key={label} className="flex flex-col-reverse gap-1 border-l border-foreground/15 pl-4 sm:pl-6">
              <dt className="text-sm text-foreground-muted">{label}</dt>
              <dd className="text-2xl tracking-tight text-foreground sm:text-3xl">{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
