"use client";

import { useEffect, useState } from "react";
import { personal } from "@/data/content";

const TYPING_SPEED = 55;
const DELETING_SPEED = 30;
const HOLD_TIME = 1400;

export default function TerminalCard() {
  const roles = personal.roles;
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<"typing" | "holding" | "deleting">("typing");

  useEffect(() => {
    const current = roles[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (phase === "typing") {
      if (text.length < current.length) {
        timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), TYPING_SPEED);
      } else {
        timeout = setTimeout(() => setPhase("holding"), HOLD_TIME);
      }
    } else if (phase === "holding") {
      timeout = setTimeout(() => setPhase("deleting"), HOLD_TIME);
    } else {
      if (text.length > 0) {
        timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), DELETING_SPEED);
      } else {
        setRoleIndex((i) => (i + 1) % roles.length);
        setPhase("typing");
      }
    }

    return () => clearTimeout(timeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, phase]);

  return (
    <div className="rounded-2xl border border-line bg-cream-soft/70 shadow-[0_1px_0_rgba(42,36,30,0.04)] overflow-hidden">
      {/* Title bar */}
      <div className="flex items-center gap-2 px-4 py-3 border-b border-line bg-cream-soft">
        <span className="h-2.5 w-2.5 rounded-full bg-accent-soft/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-accent/60" />
        <span className="h-2.5 w-2.5 rounded-full bg-ink/15" />
        <span className="ml-3 font-mono text-[11px] text-ink-faint">whoami.sh</span>
      </div>

      {/* Body */}
      <div className="px-5 py-6 font-mono text-[13px] sm:text-sm leading-relaxed">
        <p className="text-ink-faint">
          <span className="text-accent">$</span> whoami
        </p>
        <p className="mt-1 text-ink">
          <span className="text-accent-deep">&gt;</span> {personal.name}
        </p>

        <p className="mt-4 text-ink-faint">
          <span className="text-accent">$</span> role --current
        </p>
        <p className="mt-1 text-ink min-h-[1.5em]">
          <span className="text-accent-deep">&gt;</span> {text}
          <span className="inline-block w-[2px] h-[1em] bg-accent align-middle ml-0.5 animate-blink" />
        </p>

        <p className="mt-4 text-ink-faint">
          <span className="text-accent">$</span> location
        </p>
        <p className="mt-1 text-ink-soft">
          <span className="text-accent-deep">&gt;</span> {personal.location}
        </p>
      </div>
    </div>
  );
}
