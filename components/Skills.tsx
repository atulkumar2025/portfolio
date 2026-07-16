"use client";

import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { skillGroups, education } from "@/data/content";

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32 border-t border-line bg-cream-soft/40">
      <div className="max-w-content mx-auto px-6 sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="section-eyebrow"
        >
          Skills
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mt-4 font-display text-2xl sm:text-3xl font-medium text-ink"
        >
          What I work with
        </motion.h2>

        <div className="mt-14 grid md:grid-cols-2 gap-x-16 gap-y-10">
          {skillGroups.map((group, i) => (
            <motion.div
              key={group.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
            >
              <h3 className="font-mono text-xs uppercase tracking-wider text-ink-faint mb-4">
                {group.label}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-line bg-cream px-3.5 py-1.5 text-sm text-ink-soft hover:border-accent hover:text-accent transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Education */}
        <div className="mt-20 pt-14 border-t border-line">
          <p className="section-eyebrow mb-8">Education</p>
          <div className="grid sm:grid-cols-2 gap-8">
            {education.map((ed) => (
              <motion.div
                key={ed.school}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5 }}
                className="rounded-2xl border border-line bg-cream p-6"
              >
                <div className="flex items-start gap-3">
                  <GraduationCap size={20} className="text-accent mt-1 shrink-0" strokeWidth={1.8} />
                  <div>
                    <p className="font-display text-lg text-ink leading-snug">{ed.course}</p>
                    <p className="text-sm text-ink-soft mt-1">{ed.school}</p>
                    <p className="font-mono text-xs text-ink-faint mt-2">{ed.duration}</p>
                    {ed.detail && <p className="text-sm text-ink-soft mt-3 leading-relaxed">{ed.detail}</p>}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
