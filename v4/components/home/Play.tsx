"use client";

import Link from "next/link";
import { useState } from "react";

const threshold = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

export default function Play() {
  const [level, setLevel] = useState(8);
  return (
    <Link href="/lab" className="pixel-key" aria-label="Open the dither lab" title="Open the dither lab"
      onPointerMove={(event) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        setLevel(Math.max(2, Math.min(14, Math.round((event.clientX - bounds.left) / bounds.width * 16))));
      }}
      onPointerLeave={() => setLevel(8)} onFocus={() => setLevel(11)} onBlur={() => setLevel(8)}>
      <span className="pixel-grid" aria-hidden="true">
        {Array.from({ length: 64 }, (_, i) => (
          <i key={i} style={{ opacity: threshold[(Math.floor(i / 8) % 4) * 4 + i % 4] < level ? 1 : 0.08 }} />
        ))}
      </span>
      <span className="pixel-hint" aria-hidden="true">Dither lab ↗</span>
    </Link>
  );
}
