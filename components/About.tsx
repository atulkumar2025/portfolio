"use client";

import { motion } from "framer-motion";
import { personal, projects } from "@/data/content";

const facts = [
  { value: "B.Tech", label: "Computer Science & Engineering" },
  { value: `${projects.length}+`, label: "AI tools shipped end-to-end" },
  { value: "Dehradun", label: "Based in Uttarakhand, India" },
];

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32 border-t border-line">
      <div className="max-w-content mx-auto px-6 sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="section-eyebrow"
        >
          About
        </motion.p>

        <div className="mt-6 grid lg:grid-cols-[1.4fr_1fr] gap-14">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="font-display text-balance text-2xl sm:text-3xl lg:text-[2.1rem] leading-snug font-medium text-ink"
          >
            {personal.bio}
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            {facts.map((f) => (
              <div key={f.label} className="border-l-2 border-accent/40 pl-5">
                <p className="font-display text-2xl text-ink">{f.value}</p>
                <p className="text-sm text-ink-soft mt-1">{f.label}</p>
              </div>
            ))}

            <div className="pt-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-cream-soft border border-line px-4 py-2 text-xs font-mono text-accent-deep">
                {personal.availability}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
