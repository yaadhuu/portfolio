// Shared section opener: index + label in mono, title in serif.
export default function SectionHead({ index, label, title, dark = false }: { index: string; label: string; title: string; dark?: boolean }) {
  return (
    <header className="mb-[8vh] grid gap-4 md:grid-cols-12">
      <p className={`text-[12px] uppercase tracking-[0.12em] md:col-span-3 ${dark ? "text-white/55" : "text-mute"}`}>
        {index} ({label.toLowerCase()})
      </p>
      <h2 data-reveal className="font-serif text-[clamp(44px,6vw,104px)] leading-[0.9] tracking-[-0.01em] md:col-span-9">{title}</h2>
    </header>
  );
}
