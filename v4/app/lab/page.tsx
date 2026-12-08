import type { Metadata } from "next";
import Link from "next/link";
import Ditherer from "@/components/lab/Ditherer";

export const metadata: Metadata = {
  title: "Lab — Yeadhu Krishna",
  description: "Dithering Web, running live: drop a photo and print it in dots. Floyd–Steinberg, Atkinson, Bayer.",
};

export default function Lab() {
  return (
    <main data-theme="#ffffff #111111 #c2410c" className="min-h-svh px-[2.5vw] pb-[12vh] pt-5">
      <nav aria-label="Primary" className="flex items-center justify-between text-[12px] uppercase tracking-[0.08em]">
        <Link href="/" className="inline-flex min-h-11 items-center hover:text-accent">← Yeadhu Krishna</Link>
        <span className="text-mute">Lab / 01</span>
      </nav>

      <header className="mb-[7vh] mt-[9vh] grid gap-6 md:grid-cols-12">
        <p className="text-[12px] uppercase tracking-[0.12em] text-mute md:col-span-3">Lab · Dithering Web</p>
        <div className="md:col-span-9">
          <h1 className="font-serif text-[clamp(48px,7vw,120px)] leading-[0.9] tracking-[-0.01em]">Print anything <span className="italic text-accent">in dots.</span></h1>
          <p className="mt-6 max-w-[58ch] text-[14px] leading-relaxed text-ink/80">
            A browser version of my Dithering Web project. Dithering fakes shades with patterns of a few colours, the way old printers
            and screens did. The hands on the home page were made with the same Floyd–Steinberg pass. Drop in your own photo.
          </p>
        </div>
      </header>

      <Ditherer />

      <p className="mt-[8vh] text-[12px] uppercase tracking-[0.08em] text-mute">
        Source: <a href="https://github.com/yaadhuu/Dithering-software" target="_blank" rel="noreferrer" className="text-ink hover:text-accent">Dithering Web on GitHub ↗</a>
        <span className="mx-3">·</span>Sample: Michelangelo, The Creation of Adam (public domain)
      </p>
    </main>
  );
}
