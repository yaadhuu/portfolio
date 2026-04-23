export default function StatusBadge() {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-border bg-bg-card">
      <div className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-green opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-green"></span>
      </div>
      <span className="font-mono text-xs text-text-primary">Open to Internships 2025</span>
    </div>
  );
}
