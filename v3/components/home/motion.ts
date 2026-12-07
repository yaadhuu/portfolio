import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {SplitText} from "gsap/SplitText";
import {Flip} from "gsap/Flip";
import {motionTokens as t} from "@/components/lab/catalog";
import type {LabStage} from "@/components/lab/stage";
import {mountStage} from "./stages";

const INK = "#121212", PAPER = "#eeece6";

export function mountHome(root: HTMLElement, getStage: () => LabStage | null) {
  gsap.registerPlugin(ScrollTrigger, SplitText, Flip);
  const inv = () => getStage()?.invalidate();
  const q = <T extends HTMLElement = HTMLElement>(s: string) => root.querySelector<T>(s)!;
  const qa = <T extends HTMLElement = HTMLElement>(s: string) => Array.from(root.querySelectorAll<T>(s));
  const photo = q(".hero-photo"), frames = qa(".interest-frame");
  const cleanups: Array<() => void> = [];

  // Project chapters: each stage has a controller; scroll plays its demo, the visitor can take over.
  const chapters = qa(".chapter").map(el => ({el, stage: mountStage(el), facts: el.querySelector<HTMLElement>(".ch-facts")!, body: el.querySelector<HTMLElement>(".ch-body")!}));
  cleanups.push(() => chapters.forEach(c => c.stage.kill()));

  // Interest frames: scroll speed pulls focus (blur), the frame nearest the centre scales up.
  const vel = {v: 0};
  function paintFrames() {
    const c = innerWidth / 2;
    for (const f of frames) {
      const r = f.getBoundingClientRect(), near = 1 - Math.min(1, Math.abs(r.left + r.width / 2 - c) / (innerWidth * 0.45));
      f.dataset.pixel = (1 + 14 * vel.v).toFixed(2);
      if (innerWidth > 700) gsap.set(f.parentElement!, {scale: 1 + 0.06 * near ** 4});
    }
    inv();
  }
  const setVel = gsap.quickTo(vel, "v", {duration: 0.3, ease: "power3.out", onUpdate: paintFrames});
  const rest = gsap.delayedCall(0.12, () => setVel(0)).pause();
  const track = q(".interests-track");
  track.addEventListener("scroll", paintFrames, {passive: true});
  cleanups.push(() => { rest.kill(); track.removeEventListener("scroll", paintFrames); });

  // Scene 0: the opening, once per session. Any click, key or scroll jumps to the last frame.
  const html = document.documentElement;
  if ("opening" in html.dataset) {
    const e = q(".ch-e"), first = qa(".n1 .ch"), others = first.filter(c => c !== e);
    let flip: gsap.core.Timeline | undefined;
    const pixel = {p: 32};
    const finish = () => { flip?.progress(1); delete html.dataset.opening; gsap.set([e, ...others], {clearProps: "all"}); photo.dataset.pixel = "1"; inv(); off(); };
    const tl = gsap.timeline({onComplete: finish})
      .fromTo(".grid-lines i", {scaleY: 0}, {scaleY: 1, transformOrigin: "50% 0", duration: 0.6, stagger: 0.03, ease: t.out}, 0)
      .fromTo(first, {yPercent: 110, y: 0}, {yPercent: 0, y: 0, duration: 0.6, stagger: t.chars, ease: t.out}, 0.25)
      .to(e, {rotation: 14, transformOrigin: "0% 100%", duration: 0.2, ease: "power2.out"}, 0.8)
      .to(e, {yPercent: 140, duration: 0.5, ease: "power3.in"}, 0.85)
      .call(() => { const state = Flip.getState(others); gsap.set(e, {position: "absolute", left: e.offsetLeft}); flip = Flip.from(state, {duration: 0.6, ease: t.inOut}); }, [], 0.95)
      .fromTo(".n2 .ch", {yPercent: 110, y: 0}, {yPercent: 0, y: 0, duration: 0.6, stagger: t.chars, ease: t.out}, 1)
      .fromTo(".fade-in", {opacity: 0}, {opacity: 1, duration: t.ui}, 1)
      .fromTo(photo, {opacity: 0}, {opacity: 1, duration: 0.2}, 1.1)
      .fromTo(pixel, {p: 32}, {p: 1, duration: 0.6, ease: t.out, onUpdate: () => { photo.dataset.pixel = pixel.p.toFixed(2); inv(); }}, 1.2);
    const skip = () => { tl.progress(1); flip?.progress(1); };
    const events = ["pointerdown", "keydown", "wheel", "touchstart"] as const;
    const off = () => events.forEach(ev => window.removeEventListener(ev, skip));
    events.forEach(ev => window.addEventListener(ev, skip, {passive: true}));
    cleanups.push(() => { off(); tl.kill(); flip?.kill(); });
  }

  const splits: SplitText[] = [];
  const mm = gsap.matchMedia();
  mm.add({desk: "(min-width: 701px) and (prefers-reduced-motion: no-preference)", phone: "(max-width: 700px) and (prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)"}, ctx => {
    const {desk, phone, reduce} = ctx.conditions as Record<string, boolean>;
    if (reduce) return;
    // Server HTML shows the end state (demos played, facts counted); motion starts from the beginning.
    chapters.forEach(c => { c.stage.set(0); c.facts.classList.remove("is-counted"); });

    // Scenes 10 and 11: hairlines draw in, ledger statements light up word by word, LeetCode numbers roll.
    qa(".more-rule").forEach(r => gsap.fromTo(r, {scaleX: 0}, {scaleX: 1, duration: t.reveal, ease: t.out, transformOrigin: "0 50%", scrollTrigger: {trigger: r, start: "top 90%", toggleActions: "play none none reverse"}}));
    qa("[data-scrub]").forEach(el => {
      const sp = SplitText.create(el, {type: "words", aria: "none"}); splits.push(sp);
      gsap.fromTo(sp.words, {opacity: 0.15}, {opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: {trigger: el, start: "top 85%", end: "bottom 50%", scrub: t.scrub}});
    });
    const sofarFacts = q(".sofar-facts"); sofarFacts.classList.remove("is-counted");
    ScrollTrigger.create({trigger: sofarFacts, start: "top 85%", onEnter: () => sofarFacts.classList.add("is-counted"), onLeaveBack: () => sofarFacts.classList.remove("is-counted")});

    qa("[data-rise]").forEach(el => {
      const split = SplitText.create(el, {type: "lines", mask: "lines"}); splits.push(split);
      gsap.from(split.lines, {yPercent: 110, stagger: t.lines, duration: t.reveal, ease: t.out, scrollTrigger: {trigger: el, start: "top 92%", toggleActions: "play none none reverse"}});
    });
    const words = SplitText.create(desk ? ".hero-statement" : ".statement-band", {type: "words", aria: "none"}); splits.push(words);
    const titles = new Map(chapters.map(c => { const sp = SplitText.create(c.el.querySelector(".ch-title"), {type: "lines", mask: "lines"}); splits.push(sp); return [c, sp.lines]; }));

    // One chapter skeleton on a scrubbed timeline, placed at [o, o + s]: entry, title, stage demo, facts.
    const addChapter = (tl: gsap.core.Timeline, c: typeof chapters[number], o: number, s: number) => {
      const at = (x: number) => o + s * x, d = (x: number) => s * x, {el, body} = c, stageEl = el.querySelector<HTMLElement>(".ch-stage")!;
      const entry = el.dataset.entry, demo = {p: 0};
      if (entry === "resolve") tl.fromTo(stageEl, {filter: "blur(24px)", scale: 1.06}, {filter: "blur(0px)", scale: 1, duration: d(0.15)}, at(0));
      if (entry === "water") {
        const water = el.querySelector(".ch-water");
        tl.set(body, {opacity: 0}, at(0)).fromTo(water, {clipPath: "inset(100% 0% 0% 0%)"}, {clipPath: "inset(0% 0% 0% 0%)", duration: d(0.07)}, at(0))
          .set(body, {opacity: 1}, at(0.07)).to(water, {clipPath: "inset(0% 0% 100% 0%)", duration: d(0.07)}, at(0.07));
      }
      if (entry === "slice") tl.fromTo(el.querySelector(".ch-slice i:first-child"), {xPercent: 0, yPercent: 0}, {xPercent: -70, yPercent: -70, duration: d(0.15)}, at(0))
        .fromTo(el.querySelector(".ch-slice i:last-child"), {xPercent: 0, yPercent: 0}, {xPercent: 70, yPercent: 70, duration: d(0.15)}, at(0));
      if (entry === "line") tl.fromTo(el.querySelector(".ch-rule"), {scaleX: 0, opacity: 1}, {scaleX: 1, duration: d(0.07)}, at(0))
        .fromTo(body, {clipPath: "inset(50% 0% 50% 0%)"}, {clipPath: "inset(0% 0% 0% 0%)", duration: d(0.08)}, at(0.07)).to(el.querySelector(".ch-rule"), {opacity: 0, duration: d(0.03)}, at(0.12));
      if (entry === "scan") tl.fromTo(el.querySelector(".ch-scan"), {x: 0, opacity: 1}, {x: () => innerWidth, duration: d(0.15)}, at(0))
        .fromTo(body, {clipPath: "inset(0% 100% 0% 0%)"}, {clipPath: "inset(0% 0% 0% 0%)", duration: d(0.15)}, at(0)).set(el.querySelector(".ch-scan"), {opacity: 0}, at(0.15));
      if (entry === "iris") tl.fromTo(body, {clipPath: "circle(0% at 50% 55%)"}, {clipPath: "circle(75% at 50% 55%)", duration: d(0.15)}, at(0));
      tl.fromTo(titles.get(c)!, {yPercent: 110}, {yPercent: 0, duration: d(0.08)}, at(0.15))
        .fromTo(el.querySelectorAll(".ch-index, .ch-sub"), {opacity: 0, y: 24}, {opacity: 1, y: 0, duration: d(0.06), stagger: d(0.02)}, at(0.18));
      if (entry !== "resolve") tl.fromTo(stageEl, {opacity: 0.001, y: 60}, {opacity: 1, y: 0, duration: d(0.06)}, at(0.28));
      tl.fromTo(demo, {p: 0}, {p: 1, duration: d(0.44), onUpdate: () => c.stage.set(demo.p)}, at(0.36))
        .fromTo(c.facts, {opacity: 0, y: 30}, {opacity: 1, y: 0, duration: d(0.05), onStart: () => c.facts.classList.add("is-counted"), onReverseComplete: () => c.facts.classList.remove("is-counted")}, at(0.84))
        .to({}, {duration: d(0.1)}, at(0.9));
    };

    if (desk) {
      // Scene 1: name parts, portrait clip-expands to full screen, the statement scrubs in, then it shrinks away.
      const box = q(".hero-stage");
      gsap.set(photo, {transformOrigin: "0 0"});
      gsap.timeline({defaults: {ease: "none"}, onUpdate: inv, scrollTrigger: {trigger: ".hero", start: "top top", end: "+=160%", pin: true, scrub: t.scrub, invalidateOnRefresh: true}})
        .to(".hero-cue", {opacity: 0, duration: 0.1}, 0)
        .to(".n1", {x: () => -0.18 * innerWidth, scale: 0.85, opacity: 0.2, duration: 0.45}, 0.1)
        .to(".n2", {x: () => 0.18 * innerWidth, scale: 0.85, opacity: 0.2, duration: 0.45}, 0.1)
        .to(".hero-foot", {opacity: 0, duration: 0.15}, 0.1)
        .to(photo, {x: () => -photo.offsetLeft, y: () => -photo.offsetTop, scaleX: () => box.clientWidth / photo.offsetWidth, scaleY: () => box.clientHeight / photo.offsetHeight, duration: 0.45}, 0.1)
        .to(".hero-scrim", {opacity: 1, duration: 0.06}, 0.55)
        .set(".hero-statement", {opacity: 1}, 0.55)
        .fromTo(words.words, {opacity: 0.15}, {opacity: 1, duration: 0.04, stagger: 0.18 / words.words.length}, 0.57)
        .to([".hero-scrim", ".hero-statement"], {opacity: 0, duration: 0.06}, 0.82)
        .to(photo, {x: () => box.clientWidth * 0.3 - photo.offsetLeft, y: () => box.clientHeight * 0.2 - photo.offsetTop, scaleX: () => box.clientWidth * 0.4 / photo.offsetWidth, scaleY: () => box.clientHeight * 0.6 / photo.offsetHeight, opacity: 0, duration: 0.18}, 0.82);

      // Scene 2: the interests row travels sideways while the section is pinned.
      const win = q(".interests-window");
      const distance = () => Math.max(0, track.scrollWidth - win.clientWidth);
      gsap.timeline({defaults: {ease: "none"}, onUpdate: paintFrames, scrollTrigger: {trigger: ".interests", start: "top top", end: () => "+=" + innerHeight * 3, pin: true, scrub: t.scrub, invalidateOnRefresh: true,
        onUpdate: self => { setVel(gsap.utils.clamp(0, 1, Math.abs(self.getVelocity()) / 2600)); rest.restart(true); }}})
        .to(track, {x: () => -distance()}, 0).to(".interests-under", {x: () => -distance() * 0.6}, 0);

      // Scene 3: blinds open on the Bliss chapter, which plays inside the same pin. Then one pin per chapter.
      const [first, ...others] = chapters;
      const work = gsap.timeline({defaults: {ease: "none"}, scrollTrigger: {trigger: ".work", start: "top top", end: "+=260%", pin: true, scrub: t.scrub, invalidateOnRefresh: true}})
        .to(".work-panel-copy", {opacity: 0, y: -24, duration: 0.08}, 0.08)
        .to(".slats i", {scaleY: 0, duration: 0.1, stagger: {each: 0.012, from: "center"}}, 0.06)
        .set(".work-panel", {autoAlpha: 0}, 0.27);
      addChapter(work, first, 0.22, 0.78);
      for (const c of others) addChapter(gsap.timeline({defaults: {ease: "none"}, scrollTrigger: {trigger: c.el, start: "top top", end: "+=200%", pin: true, scrub: t.scrub, invalidateOnRefresh: true}}), c, 0, 1);

      ScrollTrigger.create({trigger: ".contact", start: "top top", end: "+=50%", pin: true});

      // Scene 10: the hovered row's image follows the pointer (lerp 0.12) and leans with pointer speed.
      const list = q(".more-list"), trail = q(".more-trail");
      const pos = {x: 0, y: 0, tx: 0, ty: 0, vx: 0}, setSkew = gsap.quickTo(trail, "skewX", {duration: 0.4, ease: "power3.out"});
      const follow = () => { pos.x += (pos.tx - pos.x) * 0.12; pos.y += (pos.ty - pos.y) * 0.12; gsap.set(trail, {x: pos.x, y: pos.y}); };
      const enter = (e: PointerEvent) => {
        const row = (e.target as Element).closest<HTMLElement>(".more-row"), img = row?.querySelector("img");
        if (!img || e.pointerType !== "mouse") return;
        trail.style.backgroundImage = `url("${img.currentSrc || img.src}")`;
        if (!trail.classList.contains("is-on")) { pos.x = pos.tx = e.clientX; pos.y = pos.ty = e.clientY; gsap.ticker.add(follow); }
        trail.classList.add("is-on");
      };
      const move = (e: PointerEvent) => { setSkew(gsap.utils.clamp(-6, 6, (e.clientX - pos.tx) * 0.4)); pos.tx = e.clientX; pos.ty = e.clientY; };
      const leave = () => { trail.classList.remove("is-on"); setSkew(0); gsap.delayedCall(t.ui, () => { if (!trail.classList.contains("is-on")) gsap.ticker.remove(follow); }); };
      list.addEventListener("pointerover", enter); list.addEventListener("pointermove", move); list.addEventListener("pointerleave", leave);
      cleanups.push(() => { list.removeEventListener("pointerover", enter); list.removeEventListener("pointermove", move); list.removeEventListener("pointerleave", leave); gsap.ticker.remove(follow); });
    }

    if (phone) {
      gsap.fromTo(photo, {scale: 0.86}, {scale: 1, ease: "none", scrollTrigger: {trigger: photo, start: "top 80%", end: "bottom 55%", scrub: t.scrub, onUpdate: inv}});
      gsap.fromTo(words.words, {opacity: 0.15}, {opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: {trigger: ".statement-band", start: "top 85%", end: "bottom 55%", scrub: t.scrub}});
      for (const c of chapters) {
        const demo = {p: 0}, stageEl = c.el.querySelector(".ch-stage")!;
        gsap.from(titles.get(c)!, {yPercent: 110, duration: t.reveal, ease: t.out, scrollTrigger: {trigger: c.el, start: "top 70%", toggleActions: "play none none reverse"}});
        gsap.fromTo(demo, {p: 0}, {p: 1, ease: "none", onUpdate: () => c.stage.set(demo.p), scrollTrigger: {trigger: stageEl, start: "top 75%", end: "bottom 45%", scrub: t.scrub}});
        ScrollTrigger.create({trigger: c.facts, start: "top 85%", onEnter: () => c.facts.classList.add("is-counted"), onLeaveBack: () => c.facts.classList.remove("is-counted")});
      }
      paintFrames();
    }

    // Scene 12: paper scrubs to ink as the footer arrives.
    gsap.fromTo(root, {"--ground": PAPER, "--fg": INK}, {"--ground": INK, "--fg": PAPER, ease: "none", scrollTrigger: {trigger: ".contact", start: "top bottom", end: "top 40%", scrub: true,
      onUpdate: self => root.classList.toggle("is-night", self.progress > 0.5)}});
  });

  return () => { mm.revert(); splits.forEach(s => s.revert()); cleanups.forEach(f => f()); };
}
