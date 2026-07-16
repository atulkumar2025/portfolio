import { personal } from "@/data/content";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <div className="max-w-content mx-auto px-6 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="text-center sm:text-left">
          <p className="font-mono text-sm text-ink">
            atul<span className="text-accent">.</span>dev
          </p>
          <p className="text-xs text-ink-faint mt-1">
            © {new Date().getFullYear()} {personal.name}. All rights reserved.
          </p>
        </div>
        <SocialLinks />
      </div>
    </footer>
  );
}
