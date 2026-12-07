import type { Metadata } from "next";
import { pageBy } from "@/lib/nav";
import Link from "next/link";
import { EMAIL, LINKS } from "@/lib/content";
import { hasResumePdf } from "@/lib/media";
import Reveal from "@/components/Reveal";
import { Arrow, PageHead } from "@/components/ui";

export const metadata: Metadata = { title: "Contact — Yadhu Krishna" };

export default function ContactPage() {
  const rows = [
    EMAIL && { label: "Email", value: EMAIL, href: `mailto:${EMAIL}`, ext: false },
    { label: "GitHub", value: "yaadhuu", href: LINKS.github, ext: true },
    { label: "LeetCode", value: "yaadhuu", href: LINKS.leetcode, ext: true },
    hasResumePdf()
      ? { label: "Resume", value: "PDF", href: "/resume.pdf", ext: false }
      : { label: "Resume", value: "Online", href: "/resume", ext: false },
  ].filter(Boolean) as { label: string; value: string; href: string; ext: boolean }[];

  return (
    <main className="min-h-[100svh]">
      <PageHead miller={pageBy("/contact").miller} title="Hello." line="Open to AI, ML and software engineering roles." />
      <ul className="border-t border-line px-4 pb-32 md:px-10">
        {rows.map((r, i) => {
          const inner = (
            <>
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-mute">{r.label}</span>
              <span className="flex items-center gap-4 text-[clamp(28px,4vw,56px)] font-light tracking-[-0.03em] text-fg transition-colors group-hover:text-accent">
                {r.value}
                <Arrow className="h-6 w-6" />
              </span>
            </>
          );
          const cls = "group flex min-h-[44px] items-center justify-between gap-6 py-6";
          return (
            <Reveal as="li" key={r.label} delay={i * 70} className="border-b border-line">
              {r.ext ? (
                <a href={r.href} target="_blank" rel="noreferrer" className={cls}>
                  {inner}
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : (
                <Link href={r.href} className={cls}>
                  {inner}
                </Link>
              )}
            </Reveal>
          );
        })}
      </ul>
    </main>
  );
}
