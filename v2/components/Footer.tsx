import { LINKS } from "@/lib/content";
import { ExtLink } from "@/components/ui";

export default function Footer() {
  return (
    <footer className="flex flex-col gap-4 border-t border-line px-4 py-10 font-mono text-[11px] uppercase tracking-[0.1em] text-mute md:flex-row md:items-center md:justify-between md:px-10">
      <p>Yadhu Krishna · Calicut → Amaravati</p>
      <div className="flex flex-wrap items-center gap-x-6">
        <ExtLink href={LINKS.github}>GitHub</ExtLink>
        <ExtLink href={LINKS.leetcode}>LeetCode</ExtLink>
        <span className="hidden md:inline">
          <kbd className="font-mono">Ctrl/⌘ K</kbd> to jump anywhere
        </span>
      </div>
    </footer>
  );
}
