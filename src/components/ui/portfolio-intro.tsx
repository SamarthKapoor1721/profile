"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import styles from "./portfolio-intro.module.css";

let introPlayed = false;

export function PortfolioIntro({ name }: { name: string }) {
  const [phase, setPhase] = useState<"pending" | "playing" | "done">("pending");
  const nameSlot = useRef<HTMLDivElement>(null);
  const [landing, setLanding] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (introPlayed || window.location.hash || window.scrollY > 0 || reducedMotion.matches) {
      setPhase("done");
      return;
    }

    const wordmark = nameSlot.current?.getBoundingClientRect();
    const brand = document.querySelector("[data-portfolio-brand]")?.getBoundingClientRect();
    if (wordmark && brand) {
      setLanding({
        x: brand.left + (brand.width - wordmark.width) / 2 - wordmark.left,
        y: brand.top + (brand.height - wordmark.height) / 2 - wordmark.top,
      });
    }

    setPhase("playing");
    const finish = () => {
      introPlayed = true;
      setPhase("done");
    };
    const timeout = window.setTimeout(finish, 2250);

    // A visitor who starts interacting can continue straight into the page.
    window.addEventListener("pointerdown", finish, { once: true });
    window.addEventListener("keydown", finish, { once: true });
    window.addEventListener("scroll", finish, { once: true });
    reducedMotion.addEventListener("change", finish);
    return () => {
      window.clearTimeout(timeout);
      window.removeEventListener("pointerdown", finish);
      window.removeEventListener("keydown", finish);
      window.removeEventListener("scroll", finish);
      reducedMotion.removeEventListener("change", finish);
    };
  }, []);

  if (phase === "done") return null;

  let letterIndex = 0;
  return (
    <div className={styles.intro} data-phase={phase} aria-hidden="true">
      <div className={styles.backdrop} />
      <div
        ref={nameSlot}
        className={styles.wordmark}
        style={{ "--land-x": `${landing.x}px`, "--land-y": `${landing.y}px` } as CSSProperties}
      >
        <span className={styles.line} />
        {name.split(" ").map((word) => (
          <span className={styles.word} key={word}>
            {Array.from(word, (letter) => (
              <span key={letterIndex} style={{ "--letter": letterIndex++ } as CSSProperties}>{letter}</span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}
