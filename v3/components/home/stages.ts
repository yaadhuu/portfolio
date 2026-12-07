// One interaction stage per project chapter. Each controller exposes set(p): p = how far the scripted demo has played (0 to 1).
// Scroll drives set(p); the visitor can take over. Server HTML is the end state (p = 1).

export type StageCtrl = {set: (p: number) => void; kill: () => void};
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a));

// Bliss: matching is simulated (a stable pick from the words typed), labelled as such on the page.
export const BLISS_QUERY = "a quiet street";
export function blissMatches(query: string, count: number) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  let h = 2166136261;
  for (const ch of q) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  const out = new Set<number>();
  for (let k = 0; out.size < Math.min(7, count); k++) out.add(((h ^ Math.imul(k + 1, 2654435761)) >>> 0) % count);
  return [...out];
}

function trueflood(el: HTMLElement): StageCtrl {
  const range = el.querySelector<HTMLInputElement>(".tf-range")!, clip = el.querySelector<SVGRectElement>(".tf-clip")!;
  const cross = Number(range.dataset.cross) / 100;
  const draw = (p: number) => { clip.setAttribute("width", String(p * 1000)); el.classList.toggle("is-fired", p >= cross); };
  const onRange = () => draw(Number(range.value) / 100);
  range.addEventListener("input", onRange);
  return {set: p => { draw(p); range.value = String(Math.round(p * 100)); }, kill: () => range.removeEventListener("input", onRange)};
}

function bliss(el: HTMLElement): StageCtrl {
  const input = el.querySelector<HTMLInputElement>(".bl-input")!, thumbs = Array.from(el.querySelectorAll<HTMLElement>(".bl-thumb"));
  let touched = false;
  const show = (query: string, strength: number) => {
    const hits = new Set(blissMatches(query, thumbs.length));
    el.classList.toggle("is-searching", hits.size > 0 && strength > 0);
    thumbs.forEach((t, i) => t.classList.toggle("is-match", hits.has(i) && strength > 0));
  };
  const onInput = () => { touched = true; show(input.value, 1); };
  input.addEventListener("input", onInput);
  return {
    set: p => { if (touched) return; input.value = BLISS_QUERY.slice(0, Math.round(BLISS_QUERY.length * seg(p, 0, 0.45))); show(p >= 0.5 ? BLISS_QUERY : "", 1); },
    kill: () => input.removeEventListener("input", onInput),
  };
}

// FedSentry: three rounds of client updates travel to the aggregator; a poisoned update is flagged and left out.
function fedsentry(el: HTMLElement): StageCtrl {
  const dots = Array.from(el.querySelectorAll<SVGCircleElement>(".fs-dot")), button = el.querySelector<HTMLButtonElement>(".fs-poison")!;
  const status = el.querySelector<HTMLElement>(".fs-status")!, svg = el.querySelector("svg")!;
  let touched = false, poisoned = true, last = 1;
  const draw = (p: number) => {
    const round = Math.min(2, Math.floor(p * 3)), t = p >= 1 ? 1 : p * 3 - round;
    dots.forEach((d, i) => {
      const x0 = Number(d.dataset.x), y0 = Number(d.dataset.y), bad = poisoned && i === 2;
      const x = x0 + (700 - x0) * t, y = y0 + (250 - y0) * t;
      const out = bad && t > 0.9 ? (t - 0.9) * 10 : 0;
      d.setAttribute("cx", String(x + out * 40)); d.setAttribute("cy", String(y - out * 120));
      d.style.opacity = String(t <= 0.02 ? 0 : 1 - out);
      d.classList.toggle("is-bad", bad);
    });
    svg.classList.toggle("is-poisoned", poisoned);
    status.textContent = `Round ${round + 1} of 3. ` + (poisoned ? (t > 0.9 ? "Client 3's update was flagged and left out; the global model stays steady." : "Client 3 sends a flipped-label update.") : "All five updates are averaged into the global model.");
  };
  const onClick = () => { touched = true; poisoned = !poisoned; button.setAttribute("aria-pressed", String(poisoned)); draw(last); };
  button.addEventListener("click", onClick);
  return {
    set: p => { last = p; if (!touched) { poisoned = p >= 0.34; button.setAttribute("aria-pressed", String(poisoned)); } draw(p); },
    kill: () => button.removeEventListener("click", onClick),
  };
}

// StudyMind: the answer types in, the source line is highlighted, a thread draws from the citation to the page.
function studymind(el: HTMLElement): StageCtrl {
  const typed = el.querySelector<HTMLElement>(".sm-typed")!, full = typed.dataset.full!, cite = el.querySelector<HTMLElement>(".sm-cite")!;
  const mark = el.querySelector<HTMLElement>(".sm-src mark")!, path = el.querySelector<SVGPathElement>(".sm-thread path")!, svg = el.querySelector<SVGSVGElement>(".sm-thread")!;
  let p0 = 1, routed = false;
  // Route the thread only once the answer is fully typed, so it starts at the citation's final place.
  const route = () => {
    const box = el.getBoundingClientRect(), a = cite.getBoundingClientRect(), b = mark.getBoundingClientRect();
    svg.setAttribute("viewBox", `0 0 ${box.width} ${box.height}`);
    const x1 = a.right - box.left + 6, y1 = a.top + a.height / 2 - box.top, x2 = b.left - box.left - 6, y2 = b.top + b.height / 2 - box.top;
    path.setAttribute("d", `M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}`);
    path.style.strokeDasharray = String(path.getTotalLength()); routed = true;
  };
  const draw = (p: number) => {
    if (!routed && p >= 0.5) { typed.textContent = full; route(); }
    typed.textContent = full.slice(0, Math.round(full.length * seg(p, 0, 0.5)));
    cite.style.opacity = p >= 0.5 ? "1" : "0";
    mark.style.setProperty("--hl", String(seg(p, 0.55, 0.75)));
    path.style.strokeDashoffset = String((1 - seg(p, 0.75, 1)) * (Number(path.style.strokeDasharray) || 0));
  };
  const ro = new ResizeObserver(() => { routed = false; draw(p0); }); ro.observe(el);
  return {set: p => { p0 = p; draw(p); }, kill: () => ro.disconnect()};
}

// Lyra: a made-up spectrogram (not model output) turns, column by column, into piano-roll notes.
function lyra(el: HTMLElement): StageCtrl {
  const canvas = el.querySelector("canvas")!, ctx = canvas.getContext("2d")!;
  const notes: [start: number, len: number, key: number][] = [];
  let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let x = 0.02; x < 0.98;) { const len = 0.03 + rnd() * 0.06, chord = rnd() > 0.6 ? 3 : 1, root = 36 + Math.floor(rnd() * 24);
    for (let c = 0; c < chord; c++) notes.push([x, len, root + [0, 4, 7][c]]); x += len + 0.01; }
  let spec: HTMLCanvasElement | undefined, roll: HTMLCanvasElement | undefined, p0 = 1;
  const layer = (w: number, h: number, paint: (c: CanvasRenderingContext2D) => void) => { const c = document.createElement("canvas"); c.width = w; c.height = h; paint(c.getContext("2d")!); return c; };
  const build = () => {
    const dpr = Math.min(devicePixelRatio, 2), w = Math.round(canvas.clientWidth * dpr), h = Math.round(canvas.clientHeight * dpr);
    if (!w || !h) return; canvas.width = w; canvas.height = h;
    spec = layer(w, h, c => {
      c.fillStyle = "#1d1320"; c.fillRect(0, 0, w, h);
      const bins = 84, bh = h / bins;
      for (const [x, len, key] of notes) for (const [harm, amp] of [[0, 1], [12, 0.55], [19, 0.35], [24, 0.25]] as const) {
        const bin = key - 21 + harm - 8; if (bin < 0 || bin >= bins) continue;
        c.fillStyle = `rgba(232,201,58,${amp * 0.9})`; c.fillRect(x * w, h - (bin + 1) * bh, len * w * (1 - harm / 60), bh * 1.6);
      }
      for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(122,59,105,${rnd() * 0.35})`; c.fillRect(rnd() * w, rnd() * h, w / 140, h / 84); }
    });
    roll = layer(w, h, c => {
      c.fillStyle = "#f3eef1"; c.fillRect(0, 0, w, h);
      const kh = h / 88; c.fillStyle = "rgba(122,59,105,.08)";
      for (let k = 0; k < 88; k++) if ([1, 3, 6, 8, 10].includes((k + 9) % 12)) c.fillRect(0, h - (k + 1) * kh, w, kh);
      c.fillStyle = "#7a3b69";
      for (const [x, len, key] of notes) c.fillRect(x * w, h - (key - 20) * kh, len * w - 2, Math.max(2, kh * 1.4));
    });
    draw(p0);
  };
  const draw = (p: number) => {
    if (!spec || !roll) return;
    const w = canvas.width, h = canvas.height, cut = Math.round(w * p);
    ctx.drawImage(spec, 0, 0);
    if (cut > 0) ctx.drawImage(roll, 0, 0, cut, h, 0, 0, cut, h);
    if (p > 0 && p < 1) { ctx.fillStyle = "#e8c93a"; ctx.fillRect(cut - 2, 0, 3, h); }
  };
  const ro = new ResizeObserver(build); ro.observe(canvas);
  return {set: p => { p0 = p; draw(p); }, kill: () => ro.disconnect()};
}

const none: StageCtrl = {set: () => {}, kill: () => {}};
const stages: Record<string, (el: HTMLElement) => StageCtrl> = {trueflood, bliss, fedsentry, studymind, lyra};
export const mountStage = (ch: HTMLElement) => {
  const el = ch.querySelector<HTMLElement>(".ch-stage");
  if (!el || !stages[ch.dataset.stage ?? ""]) return none;
  const ctrl = stages[ch.dataset.stage!](el); ctrl.set(1); return ctrl;
};
