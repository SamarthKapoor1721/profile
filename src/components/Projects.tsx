"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import GlassPanel from "@/components/ui/GlassPanel";
import { projects, type Project } from "@/data/projects";
import { ArrowUpRight, ExternalLink, Github, X } from "lucide-react";
import styles from "./Projects.module.css";

export default function Projects() {
  const [active, setActive] = useState<Project | null>(null);
  const featured = projects.filter((project): project is Project & { image: string } => Boolean(project.image));
  const more = projects.filter((project) => !project.image);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="container-prose py-20 md:py-28">
      <h2
        id="projects-heading"
        className="text-[clamp(3.5rem,9vw,8rem)] leading-[0.85] tracking-[-0.075em]"
      >
        Selected <em className="font-serif font-normal tracking-[-0.035em] text-accent-emerald">work.</em>
      </h2>

      {featured.length > 0 && (
        <div className="mt-10 grid gap-x-5 gap-y-9 md:mt-12 md:grid-cols-2 md:gap-y-12">
          {featured.map((project) => (
            <article key={project.slug} className={`${styles.card} relative min-w-0 rounded-2xl`}>
              <div className="relative isolate aspect-[3/2] overflow-hidden rounded-2xl border border-white/10 bg-background-panel">
                <Image
                  src={project.image}
                  alt=""
                  fill
                  unoptimized
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
                <div aria-hidden className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/35 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-black/60 px-3 py-1.5 text-xs font-bold text-white backdrop-blur-sm sm:left-5 sm:top-5">
                  {project.category}
                </span>
              </div>

              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-4 px-1 pt-4 sm:pt-5">
                <div className="min-w-0">
                  <h3 className="text-balance text-2xl leading-tight tracking-[-0.04em] lg:text-[2rem]">{project.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-foreground-muted sm:text-base">{project.tagline}</p>
                </div>
                <span className={styles.action} aria-hidden>
                  <ArrowUpRight size={20} strokeWidth={1.6} />
                </span>
              </div>

              <ProjectTrigger project={project} onOpen={setActive} />
            </article>
          ))}
        </div>
      )}

      {more.length > 0 && (
        <div className="mt-14 md:mt-20">
          {featured.length > 0 && <h3 className="kicker mb-4">More projects</h3>}
          <div className="grid gap-x-5 md:grid-cols-2">
            {more.map((project) => (
              <article key={project.slug} className={`${styles.row} relative grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-t border-border-soft px-1 py-5`}>
                <div className="min-w-0">
                  {featured.length > 0 ? (
                    <h4 className="text-xl tracking-tight">{project.title}</h4>
                  ) : (
                    <h3 className="text-xl tracking-tight">{project.title}</h3>
                  )}
                  <p className="mt-1 text-sm leading-relaxed text-foreground-muted">{project.tagline}</p>
                </div>
                <span className={styles.action} aria-hidden>
                  <ArrowUpRight size={17} strokeWidth={1.6} />
                </span>
                <ProjectTrigger project={project} onOpen={setActive} />
              </article>
            ))}
          </div>
        </div>
      )}

      <AnimatePresence>
        {active && <ProjectModal project={active} onClose={() => setActive(null)} />}
      </AnimatePresence>
    </section>
  );
}

function ProjectTrigger({ project, onOpen }: { project: Project; onOpen: (project: Project) => void }) {
  return (
    <button
      type="button"
      aria-label={`View ${project.title} case study`}
      aria-haspopup="dialog"
      onClick={() => onOpen(project)}
      className="focus-ring absolute inset-0 rounded-[inherit]"
    />
  );
}

function ProjectModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const element = dialog.current;
    if (!element) return;
    const trigger = document.activeElement;
    element.showModal();
    return () => {
      element.close();
      if (trigger instanceof HTMLElement && trigger.isConnected) trigger.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="project-dialog-title"
      onCancel={(event) => { event.preventDefault(); onClose(); }}
      className="fixed inset-0 m-0 h-[100dvh] max-h-none w-full max-w-none overflow-hidden bg-transparent p-0 text-foreground backdrop:bg-transparent"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={reduced ? { duration: 0 } : undefined}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/60 backdrop-blur-md"
        onClick={onClose}
      >
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          transition={{ duration: reduced ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto"
        >
          <GlassPanel strong className="p-6 md:p-10">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 glass rounded-full p-2 hover:bg-foreground/[0.08] focus-ring"
              aria-label="Close"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-2">
              <span className="chip">{project.category}</span>
              <span className="font-mono text-xs text-foreground-subtle">{project.year}</span>
            </div>

            <h3 id="project-dialog-title" className="mt-4 font-display text-3xl md:text-4xl font-semibold tracking-tight">
              {project.title}
            </h3>
            <p className="mt-2 text-foreground-muted">{project.tagline}</p>

            {/* Links */}
            {project.links && (
              <div className="mt-6 flex flex-wrap gap-3">
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border px-3 py-1 text-sm hover:bg-foreground/[0.04]"
                  >
                    <Github className="h-4 w-4" />
                    <span>View code</span>
                  </a>
                )}
                {project.links.demo && (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border px-3 py-1 text-sm hover:bg-foreground/[0.04]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Live demo</span>
                  </a>
                )}
                {project.links.paper && (
                  <a
                    href={project.links.paper}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-md border px-3 py-1 text-sm hover:bg-foreground/[0.04]"
                  >
                    <ExternalLink className="h-4 w-4" />
                    <span>Paper</span>
                  </a>
                )}
              </div>
            )}

            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <Section title="Problem">{project.problem}</Section>
              <Section title="Approach">{project.approach}</Section>
            </div>

            <div className="mt-8">
              <h4 className="text-xs uppercase tracking-widest text-foreground-subtle font-mono">
                Tech stack
              </h4>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {project.stack.map((t) => (
                  <span key={t} className="chip font-mono text-foreground">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <h4 className="text-xs uppercase tracking-widest text-foreground-subtle font-mono">
                Impact
              </h4>
              <ul className="mt-3 space-y-2">
                {project.impact.map((line) => (
                  <li key={line} className="flex gap-3 text-sm text-foreground">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-primary-400 shrink-0" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </GlassPanel>
        </motion.div>
      </motion.div>
    </dialog>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="text-xs uppercase tracking-widest text-foreground-subtle font-mono">
        {title}
      </h4>
      <p className="mt-2 text-sm text-foreground-muted leading-relaxed">{children}</p>
    </div>
  );
}
