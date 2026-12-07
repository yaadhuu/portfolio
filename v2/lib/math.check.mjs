// Run: npm run check  (Node 23+ strips the TS types natively)
import assert from "node:assert/strict";
import { coverTop, frameAt, nearestIndex, win } from "./math.ts";

// frame mapping clamps at both ends and hits the last frame exactly at `end`
assert.equal(frameAt(-0.2, 0.62, 144), 0);
assert.equal(frameAt(0.62, 0.62, 144), 143);
assert.equal(frameAt(1, 0.62, 144), 143);

// cover-fit always fills the canvas and pins to the top
for (const [cw, ch] of [[1440, 900], [390, 844], [2560, 1080]]) {
  const f = coverTop(1600, 831, cw, ch);
  assert.ok(f.w >= cw - 1e-6 && f.h >= ch - 1e-6);
  assert.equal(f.y, 0);
  assert.ok(Math.abs(f.x * 2 + f.w - cw) < 1e-6);
}

// nearest loaded frame: exact, neighbour, edges, none
const loaded = new Set([0, 5, 143]);
const has = (k) => loaded.has(k);
assert.equal(nearestIndex(5, 144, has), 5);
assert.equal(nearestIndex(3, 144, has), 5);
assert.equal(nearestIndex(2, 144, has), 0);
assert.equal(nearestIndex(140, 144, has), 143);
assert.equal(nearestIndex(10, 144, () => false), -1);

// beat window: off before, full inside, off after
assert.equal(win(0.1, 0.24, 0.4, 0.03), 0);
assert.equal(win(0.32, 0.24, 0.4, 0.03), 1);
assert.equal(win(0.45, 0.24, 0.4, 0.03), 0);

console.log("math checks ok");
