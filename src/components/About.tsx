"use client";

import Image from "next/image";
import { PolarAngleAxis, PolarGrid, PolarRadiusAxis, Radar, RadarChart, ResponsiveContainer } from "recharts";
import { ScrollRevealText, WordsPullUp } from "@/components/ui/words-pull-up";

const radarData = [
  { axis: "AI / Agents", score: 90 },
  { axis: "Data Systems", score: 86 },
  { axis: "ML / NLP", score: 80 },
  { axis: "Payments", score: 84 },
  { axis: "Quant Models", score: 82 },
  { axis: "Product", score: 88 },
];

const pillars = [
  {
    title: "Metrics-driven PM",
    body: "Every product decision starts from a hypothesis and ends with a measured outcome. Assumptions are explicit and stress-tested.",
  },
  {
    title: "Capital mechanics",
    body: "Hands-on across payment rails, order books, and clearing systems — comfortable reading API logs and ledger states.",
  },
  {
    title: "Builder by default",
    body: "I ship. LLM evaluation frameworks, real-time analytics, and forecasting models — prototyped and deployed quickly.",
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
              segments={[{ text: "Working at the seam" }, { text: "of AI and finance.", className: "inline-block font-serif italic tracking-[-0.025em]" }]}
              className="flex flex-wrap justify-center gap-x-[0.22em] gap-y-[0.06em]"
            />
          </h2>
          <ScrollRevealText text="I focus on the intersection of machine learning, high-volume data systems, and fintech infrastructure — from payments networks to agentic ML pipelines and the product strategy that ties them together." />
        </div>

        <div className="mt-12 grid gap-9 border-t border-border-soft pt-9 lg:mt-16 lg:grid-cols-[1.4fr_1fr] lg:gap-12 lg:pt-12">
          <div className="grid content-start gap-5 sm:grid-cols-[8.5rem_1fr]">
            <Image src="/images/passport_photo.jpeg" alt="Samarth Kapoor" width={136} height={170} className="aspect-[4/5] rounded-xl object-cover grayscale-[45%]" />
            <div>
              <h3 className="text-2xl tracking-tight">Samarth Kapoor</h3>
              <p className="mt-1 text-sm text-foreground-subtle">AI Product Manager</p>
              <p className="mt-4 leading-relaxed text-foreground-muted">
                A developer who also manages product. I bridge machine-learning systems and financial infrastructure — designing robust LLM evaluation pipelines, deploying cash-flow forecasting models, and mapping the rails money moves across. I&apos;d rather measure than guess: every parameter gets tracked and optimized.
              </p>
              <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
                {[["Role", "AI PM · Research"], ["Focus", "Fintech · ML"], ["Based", "India · Remote"], ["Status", "Open to roles"]].map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-foreground-subtle">{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <figure className="min-w-0 rounded-2xl border border-border-soft bg-black/25 px-3 pt-4 sm:px-5">
            <figcaption className="flex flex-wrap items-center justify-between gap-2 text-sm text-foreground">
              Skill radar <span className="text-xs text-foreground-subtle">Self-assessed</span>
            </figcaption>
            <ul className="sr-only">
              {radarData.map(({ axis, score }) => <li key={axis}>{axis}: {score} out of 100</li>)}
            </ul>
            <div className="h-52 w-full" aria-hidden="true">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData} outerRadius="65%">
                  <PolarGrid stroke="rgb(var(--border-soft))" />
                  <PolarAngleAxis dataKey="axis" tick={{ fill: "rgb(var(--fg-muted))", fontSize: 11 }} />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar dataKey="score" stroke="rgb(var(--primary-500))" fill="rgb(var(--primary-500))" fillOpacity={0.16} strokeWidth={1.5} isAnimationActive={false} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </figure>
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
