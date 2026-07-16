"use client";

import { motion } from "framer-motion";
import { Sparkles, MessageSquare, Bot, Globe } from "lucide-react";
import { services } from "@/data/content";

const ICONS = [Sparkles, MessageSquare, Bot, Globe];

export default function Services() {
  return (
    <section id="services" className="py-24 sm:py-32 border-t border-line">
      <div className="max-w-content mx-auto px-6 sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="section-eyebrow"
        >
          Services
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mt-4 font-display text-2xl sm:text-3xl font-medium text-ink max-w-xl"
        >
          What I can help you build
        </motion.h2>

        <div className="mt-14 grid sm:grid-cols-2 gap-6">
          {services.map((service, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 2) * 0.08 }}
                className="rounded-2xl border border-line p-7 hover:border-accent transition-colors"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-cream-soft border border-line text-accent">
                  <Icon size={19} strokeWidth={1.8} />
                </span>
                <h3 className="mt-5 font-display text-lg text-ink">{service.title}</h3>
                <p className="mt-2 text-sm text-ink-soft leading-relaxed">{service.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
