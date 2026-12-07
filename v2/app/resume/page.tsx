import type { Metadata } from "next";
import { pageBy } from "@/lib/nav";
import { RESUME } from "@/lib/content";
import { hasResumePdf } from "@/lib/media";
import Reveal from "@/components/Reveal";
import { Eyebrow, PageHead } from "@/components/ui";

export const metadata: Metadata = { title: "Resume — Yeadhu Krishna P" };

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section aria-label={title} className="grid gap-6 border-t border-line py-12 md:grid-cols-[14rem_1fr]">
      <Eyebrow>{title}</Eyebrow>
      <div>{children}</div>
    </section>
  );
}

export default function ResumePage() {
  const pdf = hasResumePdf();
  return (
    <main>
      <PageHead miller={pageBy("/resume").miller} title="Resume" line={RESUME.name} />
      <div className="px-4 pb-32 md:px-10">
        {pdf && (
          <a
            href="/resume.pdf"
            download
            className="mb-12 inline-flex min-h-[44px] items-center gap-3 border border-accent px-5 text-fg transition-colors hover:bg-accent hover:text-bg"
          >
            Download PDF
          </a>
        )}

        <Block title="Experience">
          <ul className="space-y-6">
            {RESUME.experience.map((e, i) => (
              <Reveal as="li" key={e.role + e.org} delay={i * 60} className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
                <span>
                  <span className="text-2xl tracking-[-0.01em] text-fg">{e.role}</span>
                  <span className="text-dim"> · {e.org}</span>
                </span>
                {e.when && <span className="font-mono text-sm text-mute">{e.when}</span>}
              </Reveal>
            ))}
          </ul>
        </Block>

        <Block title="Education">
          <ul className="space-y-6">
            {RESUME.education.map((e) => (
              <Reveal as="li" key={e.school} className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between">
                <span>
                  <span className="block text-2xl tracking-[-0.01em] text-fg">{e.school}</span>
                  <span className="text-dim">{e.what}</span>
                </span>
                <span className="font-mono text-sm text-mute">{e.when}</span>
              </Reveal>
            ))}
          </ul>
        </Block>

        <Block title="Honors">
          <ul className="space-y-3">
            {RESUME.honors.map((h) => (
              <Reveal as="li" key={h} className="text-xl text-fg">
                {h}
              </Reveal>
            ))}
          </ul>
        </Block>

        <Block title="Skills">
          <dl className="space-y-4">
            {RESUME.skills.map(([k, v]) => (
              <Reveal key={k} className="grid gap-1 md:grid-cols-[12rem_1fr]">
                <dt className="text-fg">{k}</dt>
                <dd className="text-dim">{v}</dd>
              </Reveal>
            ))}
          </dl>
        </Block>
      </div>
    </main>
  );
}
