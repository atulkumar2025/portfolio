"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav } from "@/data/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? "bg-cream/90 backdrop-blur-md border-b border-line" : "bg-transparent"
      }`}
    >
      <nav className="max-w-content mx-auto flex items-center justify-between px-6 sm:px-8 h-16">
        <a
          href="#home"
          className="font-mono text-sm font-medium tracking-tight text-ink hover:text-accent transition-colors"
        >
          atul<span className="text-accent">.</span>dev
        </a>

        {/* Desktop nav */}
        <ul className="hidden md:flex items-center gap-8 font-mono text-[13px] tracking-wide text-ink-soft">
          {nav.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="hover:text-accent transition-colors">
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 px-4 py-2 text-[13px] font-mono text-ink hover:border-accent hover:text-accent transition-colors"
          >
            Get In Touch
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden text-ink"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-cream border-t border-line">
          <ul className="flex flex-col px-6 py-4 gap-4 font-mono text-sm text-ink-soft">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="block py-1" onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a href="#contact" className="inline-flex items-center gap-2 text-accent" onClick={() => setOpen(false)}>
                Get In Touch
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
