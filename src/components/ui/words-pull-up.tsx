"use client";

import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { MotionValue } from "framer-motion";
import { useRef } from "react";

export const revealEase = [0.22, 1, 0.36, 1] as const;

type Segment = { text: string; className?: string };

export function WordsPullUp({
  segments,
  className,
  showAsterisk,
  enterOnLoad,
}: {
  segments: Segment[];
  className?: string;
  showAsterisk?: boolean;
  enterOnLoad?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const words = segments.flatMap(({ text, className }) =>
    text.split(" ").map((word) => ({ word, className })),
  );

  return (
    <span ref={ref} className={className}>
      <span className="sr-only">{segments.map(({ text }) => text).join(" ")}</span>
      {words.map(({ word, className }, index) => (
        <motion.span
          key={index}
          aria-hidden="true"
          initial={{ y: 20 }}
          animate={reduced || enterOnLoad || inView ? { y: 0 } : undefined}
          transition={reduced ? { duration: 0 } : { delay: index * 0.08, duration: 0.65, ease: revealEase }}
          className={className ?? "inline-block"}
        >
          {word}
          {showAsterisk && index === words.length - 1 && <span className="hero-asterisk">*</span>}
        </motion.span>
      ))}
    </span>
  );
}

export function ScrollRevealText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.2"] });
  const words = text.split(" ");
  let index = 0;

  return (
    <p ref={ref} className="mx-auto mt-7 max-w-xl text-base leading-relaxed text-foreground">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wordIndex) => (
          <span key={wordIndex} className="inline-block">
            {Array.from(word).map((letter, letterIndex) => (
              <AnimatedLetter
                key={letterIndex}
                letter={letter}
                progress={scrollYProgress}
                position={index++ / text.length}
                reduced={reduced}
              />
            ))}
            {wordIndex < words.length - 1 && " "}
          </span>
        ))}
      </span>
    </p>
  );
}

function AnimatedLetter({
  letter,
  progress,
  position,
  reduced,
}: {
  letter: string;
  progress: MotionValue<number>;
  position: number;
  reduced: boolean | null;
}) {
  const opacity = useTransform(progress, [position - 0.1, position + 0.05], [0.48, 1]);
  return <motion.span style={{ opacity: reduced ? 1 : opacity }}>{letter}</motion.span>;
}
