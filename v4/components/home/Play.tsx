import Link from "next/link";

// Home teaser for the Lab (/lab), where Dithering Web runs live.
export default function Play() {
  return (
    <section id="lab" data-theme="#ffffff #111111 #002fa7" className="px-[2.5vw] py-[14vh]">
      <Link href="/lab" data-verb="Open lab" className="group grid items-center gap-8 border-y border-ink/10 py-10 md:grid-cols-12">
        <span className="text-[12px] uppercase tracking-[0.12em] text-mute md:col-span-3">03 (lab)</span>
        <span className="md:col-span-6">
          <span className="block font-serif text-[clamp(40px,5vw,88px)] leading-[0.95]">Print anything <span className="italic text-accent">in dots.</span></span>
          <span className="mt-4 block max-w-[52ch] text-[14px] leading-relaxed text-ink/75">The odd bit of art: Dithering Web, running live. Drop in a photo and print it the way old printers did.</span>
        </span>
        <span className="justify-self-start text-[12px] uppercase tracking-[0.08em] transition-transform duration-500 group-hover:translate-x-2 md:col-span-3 md:justify-self-end">Open the lab →</span>
      </Link>
    </section>
  );
}
