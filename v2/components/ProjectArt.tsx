import type { ArtKind } from "@/lib/projects";

// Seeded, deterministic SVG backdrops (same output on server and client). Placeholder until real media arrives.
const W = 800;
const H = 600;
const FG = "var(--fg)";
const AC = "var(--accent)";

function rng(seed: string) {
  let a = 0;
  for (const c of seed) a = (Math.imul(a ^ c.charCodeAt(0), 2654435761) >>> 0) + 1;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const f = (n: number) => Math.round(n * 10) / 10;

function draw(kind: ArtKind, r: () => number) {
  switch (kind) {
    case "galaxy":
      return Array.from({ length: 700 }, (_, i) => {
        const arm = i % 3;
        const t = r() ** 0.6;
        const ang = t * 7 + (arm * Math.PI * 2) / 3 + (r() - 0.5) * 0.5;
        const rad = t * 290 + (r() - 0.5) * 30;
        const hot = r() < 0.08;
        return (
          <circle key={i} cx={f(W / 2 + Math.cos(ang) * rad * 1.25)} cy={f(H / 2 + Math.sin(ang) * rad * 0.7)} r={f(hot ? 2.4 : 0.6 + r() * 1.2)} fill={hot ? AC : FG} opacity={f(hot ? 0.9 : 0.2 + (1 - t) * 0.6)} />
        );
      });
    case "flood":
      return Array.from({ length: 34 }, (_, i) => {
        const y = 80 + i * 14;
        const amp = 4 + (i / 34) * 22 * r();
        const ph = r() * 6;
        const d = Array.from({ length: 41 }, (_, k) => `${k ? "L" : "M"}${k * 20} ${f(y + Math.sin(k * 0.35 + ph) * amp)}`).join("");
        const water = i > 20;
        return <path key={i} d={d} fill="none" stroke={water ? AC : FG} strokeWidth={water ? 1.2 : 0.8} opacity={water ? 0.25 + (i - 20) * 0.05 : 0.18} />;
      }).concat(<line key="t" x1={0} x2={W} y1={360} y2={360} stroke={AC} strokeDasharray="4 6" opacity={0.8} />);
    case "rag": {
      const cells = [];
      const q = { x: 600, y: 300 };
      for (let i = 0; i < 9; i++)
        for (let j = 0; j < 7; j++) {
          const x = 60 + i * 52;
          const y = 70 + j * 68;
          const hit = r() < 0.09;
          cells.push(
            <g key={`${i}-${j}`}>
              <rect x={x} y={y} width={38} height={52} fill="none" stroke={hit ? AC : FG} opacity={hit ? 0.95 : 0.16} />
              {Array.from({ length: 5 }, (_, k) => (
                <line key={k} x1={x + 6} x2={x + 6 + 26 * (0.4 + r() * 0.6)} y1={y + 10 + k * 8} y2={y + 10 + k * 8} stroke={FG} opacity={0.18} />
              ))}
              {hit && <line x1={x + 38} y1={y + 26} x2={q.x} y2={q.y} stroke={AC} opacity={0.5} />}
            </g>,
          );
        }
      cells.push(<circle key="q" cx={q.x} cy={q.y} r={7} fill={AC} />);
      return cells;
    }
    case "federated": {
      const n = 9;
      const nodes = Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2 + r() * 0.2;
        return { x: W / 2 + Math.cos(a) * 250, y: H / 2 + Math.sin(a) * 200 };
      });
      return [
        ...nodes.map((p, i) => <line key={`l${i}`} x1={p.x} y1={p.y} x2={W / 2} y2={H / 2} stroke={i === 3 ? AC : FG} strokeDasharray="3 5" opacity={i === 3 ? 0.9 : 0.3} />),
        ...nodes.flatMap((p, i) =>
          Array.from({ length: 14 }, (_, k) => (
            <circle key={`d${i}-${k}`} cx={f(p.x + (r() - 0.5) * 60)} cy={f(p.y + (r() - 0.5) * 60)} r={1.2} fill={FG} opacity={0.35} />
          )),
        ),
        ...nodes.map((p, i) => <circle key={`n${i}`} cx={f(p.x)} cy={f(p.y)} r={6} fill="var(--bg)" stroke={FG} opacity={0.8} />),
        <circle key="c" cx={W / 2} cy={H / 2} r={16} fill="none" stroke={AC} strokeWidth={1.5} />,
        <circle key="c2" cx={W / 2} cy={H / 2} r={4} fill={AC} />,
      ];
    }
    case "ladder":
      return Array.from({ length: 8 }, (_, i) => {
        const y = 520 - i * 58;
        const mid = 160 + i * 62 + (r() - 0.5) * 30;
        const lo = mid - 40 - r() * 40;
        const hi = mid + 40 + r() * 50;
        return (
          <g key={i}>
            <line x1={60} x2={740} y1={y} y2={y} stroke={FG} opacity={0.1} />
            <line x1={f(lo)} x2={f(hi)} y1={y} y2={y} stroke={FG} strokeWidth={8} opacity={0.22} />
            <line x1={f(mid)} x2={f(mid)} y1={y - 10} y2={y + 10} stroke={AC} strokeWidth={2} />
          </g>
        );
      });
    case "spectrum":
      return Array.from({ length: 88 }, (_, k) =>
        Array.from({ length: 3 }, (_, j) => {
          if (r() > 0.22) return null;
          const x = 30 + r() * 680;
          return <rect key={`${k}-${j}`} x={f(x)} y={f(40 + k * 6)} width={f(20 + r() * 90)} height={4} fill={r() < 0.15 ? AC : FG} opacity={f(0.25 + r() * 0.5)} />;
        }),
      );
    case "posters":
      return Array.from({ length: 18 }, (_, i) => {
        const x = 70 + (i % 6) * 112;
        const y = 90 + Math.floor(i / 6) * 150;
        const lit = i === 7;
        return <rect key={i} x={x} y={y} width={84} height={124} fill={lit ? AC : FG} opacity={lit ? 0.85 : f(0.06 + r() * 0.16)} />;
      });
    case "candles": {
      let v = 300;
      return Array.from({ length: 46 }, (_, i) => {
        const o = v;
        v += (r() - 0.48) * 40;
        const hi = Math.min(o, v) - r() * 20;
        const lo = Math.max(o, v) + r() * 20;
        const up = v < o;
        const x = 40 + i * 16;
        return (
          <g key={i} opacity={0.8}>
            <line x1={x} x2={x} y1={f(hi)} y2={f(lo)} stroke={FG} opacity={0.4} />
            <rect x={x - 4} y={f(Math.min(o, v))} width={8} height={f(Math.max(2, Math.abs(v - o)))} fill={up ? AC : FG} opacity={up ? 0.9 : 0.35} />
          </g>
        );
      });
    }
  }
}

export default function ProjectArt({ kind, seed, className = "" }: { kind: ArtKind; seed: string; className?: string }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <rect width={W} height={H} fill="var(--bg-2)" />
      {draw(kind, rng(seed))}
    </svg>
  );
}
