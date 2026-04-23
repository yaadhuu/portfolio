import { cn } from "@/lib/utils";

export default function TechTag({ name, className }: { name: string; className?: string }) {
  return (
    <div className={cn("px-3 py-1.5 rounded-full border border-border bg-bg-card hover:border-accent-primary hover:bg-accent-primary/10 transition-colors cursor-default select-none", className)}>
      <span className="font-mono text-xs text-text-primary">{name}</span>
    </div>
  );
}
