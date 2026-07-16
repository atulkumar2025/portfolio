"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";
import { experience } from "@/data/content";

export default function Experience() {
  return (
    <section id="experience" className="py-24 sm:py-32 border-t border-line bg-cream-soft/40">
      <div className="max-w-content mx-auto px-6 sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="section-eyebrow"
        >
          Experience
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mt-4 font-display text-2xl sm:text-3xl font-medium text-ink"
        >
          Where I&apos;ve worked
        </motion.h2>

        <div className="mt-14 relative">
          <div className="absolute left-[9px] top-2 bottom-2 w-px bg-line hidden sm:block" />
          <div className="space-y-10">
            {experience.map((job) => (
              <motion.div
                key={job.role}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5 }}
                className="relative sm:pl-9"
              >
                <span className="absolute left-0 top-1.5 h-5 w-5 rounded-full bg-cream-soft border-2 border-accent hidden sm:flex items-center justify-center">
                  <Briefcase size={10} className="text-accent" />
                </span>

                <div className="rounded-2xl border border-line bg-cream p-6 sm:p-7">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-xl text-ink">{job.role}</h3>
                    <span className="font-mono text-xs text-ink-faint">{job.duration}</span>
                  </div>
                  <p className="text-sm text-accent-deep mt-1">
                    {job.company} · {job.location}
                  </p>

                  <ul className="mt-4 space-y-2.5">
                    {job.points.map((point, idx) => (
                      <li key={idx} className="flex gap-3 text-sm text-ink-soft leading-relaxed">
                        <span className="text-accent mt-1.5 h-1 w-1 rounded-full bg-accent shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
