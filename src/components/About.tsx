"use client";

import Image from "next/image";
import { ScrollRevealText, WordsPullUp } from "@/components/ui/words-pull-up";

const pillars = [
  {
    title: "Product delivery",
    body: "At RabbittAI, I translate client feedback into page concepts, scope decisions, and milestones across design, content, and engineering.",
  },
  {
    title: "Automation",
    body: "I build tools that turn recurring research, data collection, and content preparation into repeatable workflows.",
  },
  {
    title: "Software engineering",
    body: "My projects span React and Node.js apps, Python risk models, and Solidity contracts. I build the interface and the services it needs.",
  },
];

export default function About() {
  return (
    <section id="about" className="container-prose py-16 md:py-24">
      <div className="rounded-[1.75rem] border border-border-soft bg-background-elevated px-5 py-12 sm:px-10 sm:py-16 lg:px-16 lg:py-24">
        <div className="text-center">
          <p className="kicker">About</p>
          <h2 className="mx-auto mt-5 max-w-3xl text-[clamp(2.5rem,6vw,6.5rem)] leading-[0.92] tracking-[-0.065em]">
            <WordsPullUp
              segments={[{ text: "From product brief" }, { text: "to working software.", className: "inline-block font-serif italic tracking-[-0.025em]" }]}
              className="flex flex-wrap justify-center gap-x-[0.22em] gap-y-[0.06em]"
            />
          </h2>
          <ScrollRevealText text="I bring product and engineering together. At RabbittAI, I help teams turn client priorities into a clear scope, then build tools that make delivery easier." />
        </div>

        <div className="mt-12 grid gap-9 border-t border-border-soft pt-9 lg:mt-16 lg:grid-cols-[1.4fr_1fr] lg:gap-12 lg:pt-12">
          <div className="grid content-start gap-5 sm:grid-cols-[8.5rem_1fr]">
            <Image src="/images/passport_photo.jpeg" alt="Samarth Kapoor" width={136} height={170} className="aspect-[4/5] rounded-xl object-cover grayscale-[45%]" />
            <div>
              <h3 className="text-2xl tracking-tight">Samarth Kapoor</h3>
              <p className="mt-1 text-sm text-foreground-subtle">AI Product Manager Intern at RabbittAI</p>
              <p className="mt-4 leading-relaxed text-foreground-muted">
                I’m a Computer Science undergraduate at Chitkara University in Punjab. I’ve built projects in conference research, UPI risk analytics, rental management, and time-locked messaging.
              </p>
              <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
                {[["Focus", "AI & automation"], ["Based", "Punjab, India"]].map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-foreground-subtle">{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="rounded-2xl border border-border-soft bg-black/25 p-5 sm:p-6">
            <p className="kicker">Education</p>
            <h3 className="mt-3 text-2xl tracking-tight">Chitkara University</h3>
            <p className="mt-1 text-foreground-muted">Bachelor of Engineering in Computer Science</p>
            <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-border-soft pt-4 text-sm">
              <div>
                <dt className="text-foreground-subtle">Expected graduation</dt>
                <dd>May 2027</dd>
              </div>
              <div>
                <dt className="text-foreground-subtle">CGPA</dt>
                <dd>8.72</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-9 grid gap-6 border-t border-border-soft pt-8 md:grid-cols-3">
          {pillars.map(({ title, body }) => (
            <div key={title}>
              <h3 className="text-lg tracking-tight text-foreground">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground-muted">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
