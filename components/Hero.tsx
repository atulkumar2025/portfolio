"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { personal } from "@/data/content";
import TerminalCard from "./TerminalCard";
import NodeGraph from "./NodeGraph";
import SocialLinks from "./SocialLinks";

export default function Hero() {
  return (
    <section id="home" className="relative pt-32 pb-24 sm:pt-40 sm:pb-32 overflow-hidden">
      {/* Ambient node graph, tucked in the corner */}
      <div className="pointer-events-none absolute -right-10 top-24 w-[320px] h-[260px] hidden lg:block">
        <NodeGraph />
      </div>

      <div className="max-w-content mx-auto px-6 sm:px-8 relative">
        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <p className="section-eyebrow mb-5">{personal.location}</p>

            <h1 className="font-display text-balance text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] font-medium text-ink">
              Turning machine learning models into{" "}
              <span className="italic text-accent">software people actually use.</span>
            </h1>

            <p className="mt-6 text-ink-soft text-base sm:text-lg max-w-xl leading-relaxed">
              I&apos;m {personal.name} — an AI and Python developer who enjoys the part after the
              model works: shipping it as a tool someone can open, use, and trust.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-cream hover:bg-accent-deep transition-colors"
              >
                View Projects
                <ArrowUpRight size={16} strokeWidth={2} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-6 py-3 text-sm font-medium text-ink hover:border-accent hover:text-accent transition-colors"
              >
                Get In Touch
              </a>
            </div>

            <SocialLinks className="mt-10" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
          >
            <TerminalCard />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
