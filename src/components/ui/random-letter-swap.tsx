"use client";

import type { Transition } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type RandomLetterSwapProps = {
  label: string;
  className?: string;
  staggerDuration?: number;
  transition?: Transition;
};

const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercase = "abcdefghijklmnopqrstuvwxyz";

export function RandomLetterSwap({
  label,
  className,
  staggerDuration = 0.015,
  transition,
}: RandomLetterSwapProps) {
  const element = useRef<HTMLSpanElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const duration = Math.max(0, (transition && "duration" in transition ? transition.duration ?? 0.2 : 0.2) * 1000);
  const delay = Math.max(0, (transition?.delay ?? 0) * 1000);
  const stagger = Math.max(0, staggerDuration * 1000);

  useEffect(() => {
    const span = element.current;
    if (!span) return;
    const trigger = span.closest<HTMLElement>("a, button") ?? span;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const letters = Array.from(label);
    let frame = 0;

    const reset = () => {
      cancelAnimationFrame(frame);
      setPreview(null);
    };

    const play = () => {
      if (reducedMotion.matches || duration === 0 || letters.length === 0) return;
      cancelAnimationFrame(frame);
      const start = performance.now();
      const end = delay + (letters.length - 1) * stagger + duration;
      let lastPaint = -Infinity;

      function tick(now: number) {
        const elapsed = now - start;
        if (elapsed >= end) {
          setPreview(null);
          return;
        }
        if (elapsed >= delay && now - lastPaint >= 45) {
          lastPaint = now;
          setPreview(letters.map((letter, index) => {
            const letterTime = elapsed - delay - index * stagger;
            if (letterTime < 0 || letterTime >= duration || !/[a-z]/i.test(letter)) return letter;
            const alphabet = letter === letter.toUpperCase() ? uppercase : lowercase;
            return alphabet[Math.floor(Math.random() * alphabet.length)];
          }).join(""));
        }
        frame = requestAnimationFrame(tick);
      }

      frame = requestAnimationFrame(tick);
    };

    const onPointerEnter = (event: PointerEvent) => {
      if (event.pointerType === "mouse" || event.pointerType === "pen") play();
    };
    const onFocus = () => {
      if (trigger.matches(":focus-visible")) play();
    };

    trigger.addEventListener("pointerenter", onPointerEnter);
    trigger.addEventListener("pointerleave", reset);
    trigger.addEventListener("focus", onFocus);
    trigger.addEventListener("blur", reset);
    reducedMotion.addEventListener("change", reset);
    return () => {
      cancelAnimationFrame(frame);
      trigger.removeEventListener("pointerenter", onPointerEnter);
      trigger.removeEventListener("pointerleave", reset);
      trigger.removeEventListener("focus", onFocus);
      trigger.removeEventListener("blur", reset);
      reducedMotion.removeEventListener("change", reset);
    };
  }, [label, duration, delay, stagger]);

  return (
    <span ref={element} className={cn("relative inline-block whitespace-nowrap", className)}>
      <span className="sr-only">{label}</span>
      <span aria-hidden="true" className={preview === null ? undefined : "invisible"}>{label}</span>
      {preview !== null && (
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 text-center">
          {preview}
        </span>
      )}
    </span>
  );
}
