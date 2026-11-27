"use client";

import { useInView } from "framer-motion";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { X } from "lucide-react";
import OptionWheel from "@/components/ui/OptionWheel";
import styles from "./TechStack.module.css";

const tools = [
  ["React", "react", "https://react.dev/", "Builds interactive user interfaces from reusable components and keeps the screen in sync with application state."],
  ["Next.js", "nextdotjs", "https://nextjs.org/", "Builds full-stack React applications with routing, server rendering, and API endpoints."],
  ["TypeScript", "typescript", "https://www.typescriptlang.org/", "Adds static types to JavaScript so editors and compilers can catch errors before code runs."],
  ["Python", "python", "https://www.python.org/", "A general-purpose language used for automation, data analysis, machine learning, and backend services."],
  ["FastAPI", "fastapi", "https://fastapi.tiangolo.com/", "A Python framework for typed HTTP APIs with request validation and automatically generated documentation."],
  ["JavaScript", "javascript", "https://developer.mozilla.org/en-US/docs/Web/JavaScript", "The language that brings web pages to life and also powers server applications through runtimes like Node.js."],
  ["Tailwind CSS", "tailwindcss", "https://tailwindcss.com/", "A utility-first CSS framework for building responsive interfaces directly in markup."],
  ["Java", "openjdk", "https://dev.java/", "A statically typed language that runs on the JVM and is widely used for backend services and large applications."],
  ["scikit-learn", "scikitlearn", "https://scikit-learn.org/", "Provides Python tools for classification, regression, clustering, and evaluating machine learning models."],
  ["Pandas", "pandas", "https://pandas.pydata.org/", "Works with tables and time-series data in Python for cleaning, joining, transforming, and reporting."],
  ["NumPy", "numpy", "https://numpy.org/", "Provides fast multidimensional arrays and numerical operations for scientific computing in Python."],
  ["Streamlit", "streamlit", "https://streamlit.io/", "Turns Python scripts into interactive web apps for dashboards, data exploration, and model demos."],
  ["Node.js", "nodedotjs", "https://nodejs.org/", "Runs JavaScript outside the browser for servers, scripts, and command-line tools."],
  ["Express", "express", "https://expressjs.com/", "A lightweight Node.js framework for HTTP routing, middleware, and web APIs."],
  ["PostgreSQL", "postgresql", "https://www.postgresql.org/", "An open-source relational database with SQL, transactions, and support for structured and JSON data."],
  ["Prisma", "prisma", "https://www.prisma.io/", "A database toolkit for JavaScript and TypeScript with a typed query client and schema management."],
  ["MongoDB", "mongodb", "https://www.mongodb.com/", "A document database that stores JSON-like records and supports flexible data models."],
  ["Git", "git", "https://git-scm.com/", "Tracks code history and lets contributors work on branches before merging changes."],
  ["Solidity", "solidity", "https://soliditylang.org/", "A language for writing smart contracts that run on the Ethereum Virtual Machine."],
  ["Ethereum", "ethereum", "https://ethereum.org/", "A blockchain platform that runs smart contracts and supports decentralized applications."],
];

function LogoReels({ columns, className }: { columns: number; className: string }) {
  return (
    <div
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

const toolLabels = tools.map(([name]) => name);

type PointerPosition = { x: number; y: number };

function ToolWheelOverlay({ source, openingPointer, onClose }: {
  source: React.RefObject<HTMLElement>;
  openingPointer: PointerPosition | null;
  onClose: (pointer: PointerPosition | null, continueDown: boolean) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const animation = useRef<Animation | null>(null);
  const closing = useRef(false);
  const pointer = useRef(openingPointer);
  const [selected, setSelected] = useState(0);
  const [preview, setPreview] = useState<number | null>(null);
  const [cardHovered, setCardHovered] = useState(false);
  const [cardFlipped, setCardFlipped] = useState(false);
  const showDetails = cardHovered || cardFlipped;
  const [name, logo, website, description] = tools[preview ?? selected];

  function stripClip() {
    const strip = source.current?.getBoundingClientRect();
    const viewport = dialog.current?.getBoundingClientRect();
    if (!strip || !viewport) return "inset(0px)";
    const top = Math.min(viewport.height, Math.max(0, strip.top - viewport.top));
    const bottom = Math.min(viewport.height - top, Math.max(0, viewport.bottom - strip.bottom));
    return `inset(${top}px 0px ${bottom}px round 0px)`;
  }

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const trigger = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    element.showModal();
    element.querySelector<HTMLElement>(".option-wheel")?.focus({ preventScroll: true });
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      animation.current = element.animate(
        [{ clipPath: stripClip() }, { clipPath: "inset(0px)" }],
        { duration: 360, easing: "cubic-bezier(.22,1,.36,1)" }
      );
    }
    return () => {
      animation.current?.cancel();
      element.close();
      document.body.style.overflow = overflow;
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  // The opening transition runs once per mount, using the strip's current position.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function requestClose(continueDown = false) {
    const element = dialog.current;
    if (!element || closing.current) return;
    closing.current = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      onClose(pointer.current, continueDown);
      return;
    }
    const currentClip = getComputedStyle(element).clipPath;
    animation.current?.cancel();
    element.dataset.closing = "true";
    animation.current = element.animate(
      [{ clipPath: currentClip === "none" ? "inset(0px)" : currentClip }, { clipPath: stripClip() }],
      { duration: 280, easing: "cubic-bezier(.45,0,.25,1)", fill: "forwards" }
    );
    animation.current.onfinish = () => onClose(pointer.current, continueDown);
  }

  return (
    <dialog
      ref={dialog}
      className={styles.overlay}
      aria-labelledby="tool-wheel-title"
      onCancel={(event) => { event.preventDefault(); requestClose(); }}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const previous = pointer.current;
        pointer.current = { x: event.clientX, y: event.clientY };
        if (event.buttons || !previous || event.clientY <= previous.y) return;
        const wheel = event.currentTarget.querySelector(`.${styles.fullWheel}`);
        const details = event.currentTarget.querySelector(`.${styles.details}`);
        if (wheel && details && event.clientY >= Math.max(wheel.getBoundingClientRect().bottom, details.getBoundingClientRect().bottom)) requestClose();
      }}
    >
      <header className={styles.overlayHeader}>
        <h2 id="tool-wheel-title" className="text-sm font-bold uppercase tracking-[0.18em]">Tools I build with</h2>
        <button type="button" onClick={() => requestClose()} aria-label="Close tool wheel" className="focus-ring grid size-12 place-items-center rounded-full border border-white/25 hover:bg-white/10">
          <X size={22} aria-hidden />
        </button>
      </header>
      <div className={styles.fullWheel}>
        <OptionWheel
          items={toolLabels}
          defaultSelected={0}
          getHref={(index: number) => tools[index][2]}
          getLogo={(index: number) => tools[index][1]}
          ariaLabel="All tools. Scroll or drag to browse. Arrow keys change selection. Enter opens the selected website."
          onChange={(index: number) => { setSelected(index); setPreview(null); }}
          onPreview={(index: number) => setPreview(index)}
          onPastEnd={() => requestClose(true)}
          wheelWithinDialog
          fontSize={2.9}
          spacing={1.5}
          inset={48}
          curve={0.65}
          tilt={9}
          blur={0}
          fade={0.18}
          minOpacity={0}
          smoothing={55}
          textColor="#aebdc6"
          activeColor="#ffffff"
        />
      </div>
      <div className={styles.details}>
        <div
          className={styles.detailCard}
          data-flipped={showDetails}
          onPointerEnter={(event) => { if (event.pointerType === "mouse") setCardHovered(true); }}
          onPointerLeave={() => setCardHovered(false)}
        >
          <button
            type="button"
            className={`${styles.flipButton} focus-ring`}
            aria-expanded={showDetails}
            aria-controls="tool-wheel-details"
            aria-label={`${showDetails ? "Hide" : "Show"} details about ${name}`}
            onClick={(event) => { if (!cardHovered || event.detail === 0) setCardFlipped(!showDetails); }}
          />
          <div className={styles.cardFaces}>
            <div className={`${styles.cardFace} ${styles.cardFront}`} aria-hidden="true">
              <span className={styles.detailLogo} style={{ maskImage: `url(https://cdn.simpleicons.org/${logo})` }} />
            </div>
            <div id="tool-wheel-details" className={`${styles.cardFace} ${styles.cardBack}`} aria-hidden={!showDetails}>
              <h3>{name}</h3>
              <p>{description}</p>
              <a href={website} target="_blank" rel="noopener noreferrer" tabIndex={showDetails ? 0 : -1} onFocus={(event) => { if (event.currentTarget.matches(":focus-visible")) setCardFlipped(true); }} className="focus-ring">Visit website</a>
            </div>
          </div>
        </div>
      </div>
      <p className={styles.wheelHint}>Scroll or drag to explore · Scroll past the last tool to return</p>
    </dialog>
  );
}

export default function TechStack() {
  const section = useRef<HTMLElement>(null);
  const openingPointer = useRef<PointerPosition | null>(null);
  const hoverDismissed = useRef(false);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [expanded, setExpanded] = useState(false);
  const inView = useInView(section, { amount: 0.25 });

  function cancelHover() {
    if (hoverTimer.current !== null) clearTimeout(hoverTimer.current);
    hoverTimer.current = null;
  }

  useEffect(() => cancelHover, []);

  function openFromHover(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || hoverDismissed.current || expanded) return;
    openingPointer.current = { x: event.clientX, y: event.clientY };
    if (hoverTimer.current !== null) return;
    hoverTimer.current = setTimeout(() => {
      hoverTimer.current = null;
      setExpanded(true);
    }, 130);
  }

  return (
    <>
      <section
        ref={section}
        aria-labelledby="tech-stack-heading"
        className={`${styles.section} relative isolate overflow-hidden border-y border-white/10 text-white`}
        data-in-view={inView}
        onPointerMove={openFromHover}
        onPointerLeave={() => {
          cancelHover();
          if (!expanded) hoverDismissed.current = false;
        }}
      >
        <div className="noise-overlay pointer-events-none absolute inset-0 -z-10 opacity-20" aria-hidden />
        <div className="container-prose pb-4 pt-7 md:pb-6 md:pt-10">
          <h2 id="tech-stack-heading" className="text-xs font-bold uppercase tracking-[0.18em] text-slate-200">
            Tools I build with
          </h2>
          <div className="relative">
            <LogoReels columns={2} className="grid grid-cols-2 md:hidden" />
            <LogoReels columns={5} className="hidden md:grid md:grid-cols-5" />
            <button
              type="button"
              aria-label="Explore all tools in a full-screen scroll wheel"
              aria-haspopup="dialog"
              onClick={() => { cancelHover(); openingPointer.current = null; setExpanded(true); }}
              className="focus-ring absolute inset-0 w-full"
            />
          </div>
        </div>
      </section>
      {expanded && (
        <ToolWheelOverlay
          source={section}
          openingPointer={openingPointer.current}
          onClose={(pointer, continueDown) => {
            const bounds = section.current?.getBoundingClientRect();
            hoverDismissed.current = Boolean(bounds && (!pointer || pointer.y >= bounds.top && pointer.y <= bounds.bottom));
            setExpanded(false);
            if (continueDown && bounds && bounds.bottom > 0) {
              requestAnimationFrame(() => window.scrollBy({ top: bounds.bottom, behavior: "instant" }));
            }
          }}
        />
      )}
    </>
  );
}
