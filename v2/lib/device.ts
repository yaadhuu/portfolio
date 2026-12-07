export type Tier = "low" | "mid" | "high";

export function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Rough device tier. Low = weak phones / data saver; they get fewer particles and no cursor light. */
export function deviceTier(): Tier {
  if (typeof navigator === "undefined") return "mid";
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  const cores = nav.hardwareConcurrency ?? 4;
  const mem = nav.deviceMemory ?? 8;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  // 4 cores only means "weak" on touch devices; plenty of 4-core laptops are fine
  if (nav.connection?.saveData || mem <= 3 || (coarse && cores <= 4)) return "low";
  return coarse || window.innerWidth < 768 ? "mid" : "high";
}
