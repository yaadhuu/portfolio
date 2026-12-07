"use client";

import { useEffect, useState } from "react";
import { person, nav } from "@/lib/site";

// One span per letter: each rises in on load and flips style on hover. Spaces stay plain.
function Letters({ text, from }: { text: string; from: number }) {
  return Array.from(text, (ch, i) =>
    ch === " " ? <span key={i}>&nbsp;</span> : (
      <span key={i} className="ch" style={{ "--i": from + i } as React.CSSProperties}>{ch}</span>
    ),
  );
}

// Local time in Kerala, client-only so server and client markup match.
function useClock(tz: string) {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz });
    const tick = () => setT(f.format(new Date()));
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, [tz]);
  return t;
}

export default function Hero() {
  const [scrolled, setScrolled] = useState(false);
  const time = useClock(person.timezone);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const [first, ...rest] = person.name; // "Y" + the e-slot + "adhu Krishna"
  const meta = [
    { k: "now", v: person.now },
    { k: "based", v: `${person.location}${time ? `, ${time} IST` : ""}` },
    { k: "study", v: person.study },
  ];

  return (
    <header data-theme="#ffffff #111111 #002fa7" data-e={scrolled} className="hero relative z-10 flex h-svh min-h-[600px] flex-col px-[2.5vw] pb-[3vh] pt-5">
      <nav aria-label="Primary" className="fade-in flex justify-end text-[12px] uppercase tracking-[0.08em]">
        <ul className="flex gap-1">
          {nav.map((n) => (
            <li key={n.href}>
              <a href={n.href} className="inline-flex min-h-11 items-center px-3 transition-colors hover:text-accent">{n.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <h1 aria-label={`Hi, I'm ${person.display}, ${person.role}`} className="font-serif leading-[0.9] tracking-[-0.02em]">
          <span aria-hidden="true" className="line block text-[clamp(26px,3.6vw,64px)] italic text-mute">
            <Letters text="Hi, I’m" from={0} />
          </span>
          <span aria-hidden="true" className="line flex justify-center whitespace-nowrap text-[clamp(56px,12vw,220px)] tracking-[0.02em]">
            <Letters text={first} from={4} />
            <span className="e-slot"><span className="e-clip"><span className="e-glyph">e</span></span></span>
            <Letters text={rest.join("")} from={5} />
          </span>
        </h1>
        <p className="fade-in mt-[3vh] font-serif text-[clamp(26px,2.8vw,44px)] italic leading-none text-accent">{person.role}</p>
        <p className="fade-in mt-5 max-w-[46ch] text-[14px] leading-relaxed text-ink/75">{person.tagline}</p>
      </div>

      <dl className="fade-in grid gap-3 text-[12px] uppercase tracking-[0.08em] sm:grid-cols-3">
        {meta.map((m, i) => (
          <div key={m.k} className={`flex gap-2 ${i === 1 ? "sm:justify-center" : i === 2 ? "sm:justify-end" : ""}`}>
            <dt className="text-mute">({m.k})</dt>
            <dd>{m.v}</dd>
          </div>
        ))}
      </dl>
    </header>
  );
}
