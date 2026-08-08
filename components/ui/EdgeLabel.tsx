export default function EdgeLabel({
  text,
  side = "left",
}: {
  text: string;
  side?: "left" | "right";
}) {
  return (
    <span
      aria-hidden="true"
      className={`
        pointer-events-none absolute top-0 hidden select-none xl:block
        font-mono text-[10px] uppercase tracking-[0.3em] text-text-muted
        ${side === "left" ? "-left-8 xl:-left-14" : "-right-8 xl:-right-14"}
      `}
      style={{
        writingMode: "vertical-rl",
        textOrientation: "mixed",
        transform: side === "left" ? "rotate(180deg)" : undefined,
      }}
    >
      {text}
    </span>
  );
}
