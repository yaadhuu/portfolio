"use client";

import { useState } from "react";
import { person, experience, interests, music } from "@/lib/site";

const TABS = [
  { id: "work", label: "Industry" },
  { id: "campus", label: "Campus" },
] as const;

// Experience on a sage ground, set in sans: who I am, then roles behind an Industry / Campus switch.
export default function About() {
  const [tab, setTab] = useState<(typeof TABS)[number]["id"]>("work");
  const roles = experience.filter((e) => e.kind === tab);

  return (
    <section id="about" data-theme="#dde3d5 #17211b #2f6b4f" className="px-[2.5vw] py-[16vh]">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-[12px] uppercase tracking-[0.12em] text-mute">Experience</p>
          <h2 className="mt-6 text-[clamp(36px,3.8vw,60px)] font-semibold leading-[0.98] tracking-[-0.035em]">Where I have worked</h2>
          <p className="mt-8 text-[17px] leading-relaxed text-ink/85">{person.bio}</p>
          <p className="mt-6 text-[12px] uppercase leading-relaxed tracking-[0.08em] text-mute">{person.education}</p>

          <h3 className="mt-12 text-[12px] uppercase tracking-[0.12em] text-mute">Focus</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {interests.map((i) => <li key={i} className="rounded-full border border-ink/15 px-3 py-1.5 text-[13px]">{i}</li>)}
          </ul>

          <h3 className="mt-12 text-[12px] uppercase tracking-[0.12em] text-mute">Off the clock</h3>
          <p className="mt-4 text-[15px] leading-relaxed text-ink/80">{music}</p>
        </div>

        <div className="lg:col-span-7 lg:col-start-6">
          <div role="tablist" aria-label="Experience" className="inline-flex rounded-full border border-ink/15 p-1">
            {TABS.map((t) => (
              <button key={t.id} role="tab" type="button" id={`tab-${t.id}`} aria-selected={tab === t.id} aria-controls="exp-panel" onClick={() => setTab(t.id)}
                className={`min-h-11 rounded-full px-5 text-[12px] uppercase tracking-[0.08em] transition-colors active:scale-[.97] ${tab === t.id ? "bg-ink text-paper" : "hover:bg-ink/5"}`}>
                {t.label}
              </button>
            ))}
          </div>

          <ol id="exp-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} key={tab} className="exp-panel mt-10 border-t border-ink/15">
            {roles.map((e) => (
              <li key={e.org} className="grid gap-2 border-b border-ink/15 py-8 md:grid-cols-[11rem_1fr] md:gap-8">
                <span className="text-[12px] uppercase tracking-[0.08em] text-mute">{e.when}</span>
                <div>
                  <p className="text-[clamp(22px,1.9vw,28px)] font-medium leading-tight tracking-[-0.02em]">{e.role}</p>
                  <p className="mt-1 text-[12px] uppercase tracking-[0.08em] text-accent">{e.org} · {e.where}</p>
                  <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-ink/75">{e.what}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
