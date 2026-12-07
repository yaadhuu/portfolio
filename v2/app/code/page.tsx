import type { Metadata } from "next";
import { pageBy } from "@/lib/nav";
import Link from "next/link";
import { getLeetCode, getRepos } from "@/lib/live";
import { LINKS } from "@/lib/content";
import Reveal from "@/components/Reveal";
import { Arrow, ExtLink, Eyebrow, PageHead } from "@/components/ui";

export const metadata: Metadata = { title: "Code — Yadhu Krishna" };
export const revalidate = 3600;

const fmtDate = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { month: "short", year: "numeric" });

export default async function CodePage() {
  const [lc, repos] = await Promise.all([getLeetCode("yaadhuu"), getRepos("yaadhuu")]);
  const all = lc?.solved.find((s) => s.difficulty === "All");
  const parts = lc?.solved.filter((s) => s.difficulty !== "All") ?? [];

  return (
    <main>
      <PageHead miller={pageBy("/code").miller} title="Code" line="Practice in public, refreshed every hour." />

      <section aria-labelledby="lc" className="grid gap-12 border-t border-line px-4 py-20 md:grid-cols-[1fr_1.4fr] md:px-10">
        <div>
          <Eyebrow>LeetCode · yaadhuu</Eyebrow>
          <h2 id="lc" className="sr-only">
            LeetCode
          </h2>
          {all ? (
            <Reveal className="mt-6">
              <p className="text-[clamp(80px,12vw,180px)] font-black leading-[0.85] tracking-[-0.05em] text-fg">{all.count}</p>
              <p className="mt-3 font-serif text-2xl italic text-accent">problems solved</p>
              {lc?.ranking ? <p className="mt-2 text-dim">Global ranking {lc.ranking.toLocaleString("en-US")}</p> : null}
            </Reveal>
          ) : (
            <p className="mt-6 max-w-sm text-dim">Live stats are not reachable right now.</p>
          )}
          <ExtLink href={LINKS.leetcode} className="mt-4">
            LeetCode profile
          </ExtLink>
        </div>
        {parts.length > 0 && (
          <ul className="self-end">
            {parts.map((s, i) => {
              const pct = s.total ? s.count / s.total : 0;
              return (
                <Reveal as="li" key={s.difficulty} delay={i * 90} className="border-b border-line py-6">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xl text-fg">{s.difficulty}</span>
                    <span className="font-mono text-sm text-dim">
                      {s.count} <span className="text-mute">/ {s.total}</span>
                    </span>
                  </div>
                  <div className="mt-3 h-px bg-line" role="img" aria-label={`${s.count} of ${s.total} ${s.difficulty} problems`}>
                    <div className="h-px bg-accent" style={{ width: `${Math.max(pct * 100, 0.5)}%` }} />
                  </div>
                </Reveal>
              );
            })}
          </ul>
        )}
      </section>

      <section aria-labelledby="gh" className="border-t border-line px-4 py-20 md:px-10">
        <div className="flex items-baseline justify-between gap-6">
          <h2 id="gh">
            <Eyebrow>GitHub · yaadhuu</Eyebrow>
          </h2>
          <ExtLink href={LINKS.github}>All repositories</ExtLink>
        </div>
        {repos && repos.length > 0 ? (
          <ul className="mt-8 border-t border-line">
            {repos.map((r) => (
              <li key={r.name} className="border-b border-line">
                <a
                  href={r.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="group grid min-h-[44px] gap-1 py-5 md:grid-cols-[minmax(12rem,1fr)_2fr_auto] md:items-baseline md:gap-8"
                >
                  <span className="text-xl tracking-[-0.01em] text-fg transition-colors group-hover:text-accent">{r.name}</span>
                  <span className="text-sm leading-relaxed text-dim">{r.description ?? ""}</span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-mute">
                    {[r.language, r.stargazers_count ? `★ ${r.stargazers_count}` : null, fmtDate(r.pushed_at)].filter(Boolean).join(" · ")}
                  </span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-8 text-dim">GitHub is not reachable right now.</p>
        )}
        <Link href="/work" className="group mt-12 inline-flex min-h-[44px] items-center gap-3 text-fg">
          <span className="border-b border-accent pb-0.5">Projects with write-ups</span>
          <Arrow />
        </Link>
      </section>
    </main>
  );
}
