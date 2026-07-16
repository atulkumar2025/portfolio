"use client";

import { motion } from "framer-motion";
import { Award, ExternalLink } from "lucide-react";
import { certifications } from "@/data/content";

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 sm:py-32 border-t border-line">
      <div className="max-w-content mx-auto px-6 sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="section-eyebrow"
        >
          Certifications &amp; Courses
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mt-4 font-display text-2xl sm:text-3xl font-medium text-ink max-w-xl"
        >
          Learning that keeps pace with the field
        </motion.h2>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert, i) => {
            const Wrapper = cert.href ? motion.a : motion.div;
            return (
              <Wrapper
                key={cert.title}
                {...(cert.href ? { href: cert.href, target: "_blank", rel: "noopener noreferrer" } : {})}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.06 }}
                className={`group flex items-start gap-3.5 rounded-2xl border border-line bg-cream-soft/40 p-5 ${
                  cert.href ? "hover:border-accent hover:bg-cream transition-colors" : ""
                }`}
              >
                <span className="mt-0.5 shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-cream border border-line text-accent">
                  <Award size={16} strokeWidth={1.8} />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-ink leading-snug">{cert.title}</p>
                  <p className="text-xs text-ink-faint mt-1 font-mono">{cert.issuer}</p>
                </div>
                {cert.href && (
                  <ExternalLink
                    size={14}
                    className="ml-auto mt-0.5 text-ink-faint group-hover:text-accent transition-colors shrink-0"
                  />
                )}
              </Wrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
}
