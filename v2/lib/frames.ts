import { nearestIndex } from "./math";

export const FRAME_COUNT = 144;
export const PRIORITY_FRAMES = 6;
// Decoded frames kept around the playhead. 21 desktop bitmaps ≈ 110 MB; all 144 would be ≈ 770 MB.
const WINDOW = 10;

export type FrameSet = "d" | "m";

export const frameUrl = (set: FrameSet, i: number) => `/frames/${set}/f_${String(i).padStart(3, "0")}.webp`;

// shortcut: set is fixed per visit; a phone rotated to landscape keeps the (upscaled) mobile frames.
export const pickSet = (): FrameSet => (window.innerWidth / window.innerHeight < 1.05 ? "m" : "d");

/**
 * Downloads every frame as a compressed Blob (~5 MB total), but only keeps a moving window
 * of decoded ImageBitmaps around `focus(i)`. First and last frames stay pinned.
 */
export function createFrameStore(set: FrameSet, signal: AbortSignal, onChange: () => void) {
  const blobs: (Blob | undefined)[] = new Array(FRAME_COUNT);
  const bitmaps = new Map<number, ImageBitmap>();
  const pending = new Set<number>();
  const pinned = new Set([0, FRAME_COUNT - 1]);
  let center = 0;

  const inWindow = (i: number) => pinned.has(i) || Math.abs(i - center) <= WINDOW;

  function decode(i: number) {
    const blob = blobs[i];
    if (!blob || bitmaps.has(i) || pending.has(i) || !inWindow(i)) return;
    pending.add(i);
    createImageBitmap(blob)
      .then((b) => {
        pending.delete(i);
        if (signal.aborted || !inWindow(i)) return b.close();
        bitmaps.set(i, b);
        onChange();
      })
      .catch(() => pending.delete(i));
  }

  const fetchBlob = (i: number) =>
    fetch(frameUrl(set, i), { signal })
      .then((r) => (r.ok ? r.blob() : Promise.reject(r.status)))
      .then((b) => {
        blobs[i] = b;
        decode(i);
      })
      .catch(() => {}); // a missing frame falls back to its nearest decoded neighbour

  const first = Promise.all(Array.from({ length: PRIORITY_FRAMES }, (_, i) => fetchBlob(i)));
  first.then(() => {
    // last frame early: the dissolve needs it as a texture
    const queue = [FRAME_COUNT - 1, ...Array.from({ length: FRAME_COUNT - 1 - PRIORITY_FRAMES }, (_, k) => k + PRIORITY_FRAMES)];
    const worker = async () => {
      while (queue.length && !signal.aborted) await fetchBlob(queue.shift()!);
    };
    for (let w = 0; w < 4; w++) worker();
  });

  return {
    first,
    focus(i: number) {
      if (i === center) return;
      center = i;
      for (const [k, b] of bitmaps)
        if (!inWindow(k)) {
          b.close();
          bitmaps.delete(k);
        }
      for (let d = 0; d <= WINDOW; d++) {
        if (i + d < FRAME_COUNT) decode(i + d);
        if (i - d >= 0) decode(i - d);
      }
    },
    get(i: number) {
      return bitmaps.get(nearestIndex(i, FRAME_COUNT, (k) => bitmaps.has(k)));
    },
    last: () => bitmaps.get(FRAME_COUNT - 1),
    dispose() {
      bitmaps.forEach((b) => b.close());
      bitmaps.clear();
    },
  };
}
