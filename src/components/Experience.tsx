"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { experience } from "@/data/experience";
import { Award, Briefcase, FlaskConical, GraduationCap } from "lucide-react";

const experienceIcons = {
  work: Briefcase,
  project: FlaskConical,
  education: GraduationCap,
  achievement: Award,
};

export default function Experience() {
  return (
    <section id="experience" className="container-prose py-24 md:py-32">
      <SectionHeading
        eyebrow="Experience"
        title="Experience & education."
        description="My internship at RabbittAI, Computer Science studies, and work with student hackathon teams."
      />

      <div className="mt-14 relative">
        <div
          aria-hidden
          className="absolute left-[15px] top-1 bottom-1 w-px bg-foreground/15"
        />

        <ul className="space-y-10">
          {experience.map((item, i) => {
            const Icon = experienceIcons[item.type] ?? GraduationCap;
            const isActive = item.period.includes("Present");

            return (
              <motion.li
                key={item.role}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ delay: i * 0.06, duration: 0.5 }}
                className="relative pl-10 sm:pl-14"
              >
                <div
                  className={`absolute left-0 top-1 grid h-8 w-8 place-items-center rounded-full border border-border-soft ${
                    isActive ? "bg-primary-500" : "bg-background-elevated"
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 ${isActive ? "text-black" : "text-foreground"}`} />
                </div>

                <div className="rounded-2xl border border-border-soft bg-background-elevated p-5 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-xl tracking-wide text-foreground">
                      {item.role}
                    </h3>
                    <span className="chip">{item.period}</span>
                  </div>
                  <p className="mt-1 font-scrawl text-base text-primary-500">{item.org}</p>

                  <p className="mt-3 text-base text-foreground-muted leading-relaxed">
                    {item.summary}
                  </p>

                  <ul className="mt-4 space-y-2 text-base text-foreground-muted">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex gap-2.5 items-start">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary-500" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
