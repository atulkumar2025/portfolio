"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { personal } from "@/data/content";
import SocialLinks from "./SocialLinks";

type Status = "idle" | "sending" | "success" | "error";

const FORMSPREE_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ENDPOINT;

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Fallback: no Formspree endpoint configured yet — open the user's email client instead.
    if (!FORMSPREE_ENDPOINT) {
      const subject = encodeURIComponent(String(data.get("subject") || "Portfolio contact"));
      const body = encodeURIComponent(
        `${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`
      );
      window.location.href = `mailto:${personal.email}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="contact" className="py-24 sm:py-32 border-t border-line bg-cream-soft/40">
      <div className="max-w-content mx-auto px-6 sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="section-eyebrow"
        >
          Contact
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="mt-4 font-display text-2xl sm:text-3xl font-medium text-ink max-w-lg"
        >
          Have a project in mind? Let&apos;s talk.
        </motion.h2>

        <div className="mt-14 grid lg:grid-cols-[0.85fr_1.15fr] gap-10">
          {/* Info column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <div className="rounded-2xl border border-line bg-cream p-6 flex items-start gap-4">
              <Mail size={19} className="text-accent mt-0.5 shrink-0" strokeWidth={1.8} />
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-ink-faint">Email</p>
                <a href={`mailto:${personal.email}`} className="text-sm text-ink hover:text-accent transition-colors">
                  {personal.email}
                </a>
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-cream p-6 flex items-start gap-4">
              <Phone size={19} className="text-accent mt-0.5 shrink-0" strokeWidth={1.8} />
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-ink-faint">Phone</p>
                <p className="text-sm text-ink">{personal.phone}</p>
              </div>
            </div>

            <div className="rounded-2xl border border-line bg-cream p-6 flex items-start gap-4">
              <MapPin size={19} className="text-accent mt-0.5 shrink-0" strokeWidth={1.8} />
              <div>
                <p className="text-xs font-mono uppercase tracking-wider text-ink-faint">Location</p>
                <p className="text-sm text-ink">{personal.location}</p>
              </div>
            </div>

            <div className="pt-2">
              <SocialLinks />
            </div>
          </motion.div>

          {/* Form column */}
          <motion.form
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            onSubmit={handleSubmit}
            className="rounded-2xl border border-line bg-cream p-6 sm:p-8 space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="name" className="text-xs font-mono uppercase tracking-wider text-ink-faint">
                  Your Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="mt-2 w-full rounded-lg border border-line bg-cream-soft/40 px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:border-accent"
                  placeholder="Jane Doe"
                />
              </div>
              <div>
                <label htmlFor="email" className="text-xs font-mono uppercase tracking-wider text-ink-faint">
                  Your Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="mt-2 w-full rounded-lg border border-line bg-cream-soft/40 px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:border-accent"
                  placeholder="jane@email.com"
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="text-xs font-mono uppercase tracking-wider text-ink-faint">
                Subject
              </label>
              <input
                id="subject"
                name="subject"
                type="text"
                required
                className="mt-2 w-full rounded-lg border border-line bg-cream-soft/40 px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:border-accent"
                placeholder="Let's build something"
              />
            </div>

            <div>
              <label htmlFor="message" className="text-xs font-mono uppercase tracking-wider text-ink-faint">
                Your Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="mt-2 w-full rounded-lg border border-line bg-cream-soft/40 px-4 py-3 text-sm text-ink placeholder:text-ink-faint focus:outline-none focus:border-accent resize-none"
                placeholder="Tell me a little about what you need."
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-cream hover:bg-accent-deep transition-colors disabled:opacity-60"
            >
              <Send size={15} strokeWidth={2} />
              {status === "sending" ? "Sending…" : "Send Message"}
            </button>

            {status === "success" && (
              <p className="flex items-center gap-2 text-sm text-accent-deep">
                <CheckCircle2 size={16} /> Thanks — your message is on its way. I&apos;ll reply soon.
              </p>
            )}
            {status === "error" && (
              <p className="flex items-center gap-2 text-sm text-red-700">
                <AlertCircle size={16} /> Something went wrong — email me directly at {personal.email}.
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
