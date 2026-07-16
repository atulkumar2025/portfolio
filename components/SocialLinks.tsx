import { Github, Linkedin, Mail, Code2 } from "lucide-react";
import { socials } from "@/data/content";

const ICONS: Record<string, React.ElementType> = {
  github: Github,
  linkedin: Linkedin,
  mail: Mail,
  leetcode: Code2,
};

export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {socials.map((s) => {
        const Icon = ICONS[s.icon] ?? Code2;
        return (
          <a
            key={s.label}
            href={s.href}
            target={s.href.startsWith("http") ? "_blank" : undefined}
            rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
            aria-label={s.label}
            title={s.label}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink/15 text-ink-soft hover:text-accent hover:border-accent transition-colors"
          >
            <Icon size={17} strokeWidth={1.8} />
          </a>
        );
      })}
    </div>
  );
}
