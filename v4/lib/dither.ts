// Dithering kernels for the Lab (ported idea from github.com/yaadhuu/Dithering-software).
// Input: greyscale 0..1 per pixel. Output: palette index per pixel (0 = dark, levels-1 = light).

export type Algo = "floyd" | "atkinson" | "bayer" | "threshold";

const BAYER4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

// Error-diffusion weights: [dx, dy, weight].
const KERNELS: Record<"floyd" | "atkinson", [number, number, number][]> = {
  floyd: [[1, 0, 7 / 16], [-1, 1, 3 / 16], [0, 1, 5 / 16], [1, 1, 1 / 16]],
  atkinson: [[1, 0, 1 / 8], [2, 0, 1 / 8], [-1, 1, 1 / 8], [0, 1, 1 / 8], [1, 1, 1 / 8], [0, 2, 1 / 8]],
};

export function dither(grey: Float32Array, w: number, h: number, algo: Algo, levels: number): Uint8Array {
  const out = new Uint8Array(w * h);
  const n = levels - 1;
  const g = grey.slice();
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (algo === "bayer") {
        out[i] = Math.min(n, Math.floor(g[i] * n + BAYER4[(y & 3) * 4 + (x & 3)]));
        continue;
      }
      const q = Math.max(0, Math.min(n, Math.round(g[i] * n)));
      out[i] = q;
      if (algo === "threshold") continue;
      const err = g[i] - q / n;
      for (const [dx, dy, wt] of KERNELS[algo]) {
        const xx = x + dx, yy = y + dy;
        if (xx >= 0 && xx < w && yy < h) g[yy * w + xx] += err * wt;
      }
    }
  }
  return out;
}

// Self-check (dev only): a flat 50% grey dithered to 2 levels should come out about half dark.
if (process.env.NODE_ENV === "development") {
  const flat = new Float32Array(64 * 64).fill(0.5);
  for (const a of ["floyd", "atkinson", "bayer"] as Algo[]) {
    const lit = dither(flat, 64, 64, a, 2).reduce((s, v) => s + v, 0) / (64 * 64);
    console.assert(Math.abs(lit - 0.5) < 0.1, `dither ${a}: 50% grey gave ${lit}`);
  }
}
