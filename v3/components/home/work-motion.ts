import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {SplitText} from "gsap/SplitText";
import {motionTokens as t} from "@/components/lab/catalog";
import type {LabStage} from "@/components/lab/stage";

// Project page: title rises, the cover pulls focus, images open from a clip, numbers roll, the next-project line fills.
export function mountWork(root: HTMLElement, getStage: () => LabStage | null) {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  const inv = () => getStage()?.invalidate();
  const splits: SplitText[] = [];
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const title = root.querySelector<HTMLElement>(".wp-title")!;
    const split = SplitText.create(title, {type: "lines", mask: "lines"}); splits.push(split);
    const cover = root.querySelector<HTMLElement>(".wp-cover")!, focus = {p: 18};
    gsap.timeline()
      .from(split.lines, {yPercent: 110, duration: t.reveal, stagger: t.lines, ease: t.out}, 0.1)
      .from([".wp-index", ".wp-line"], {opacity: 0, y: 18, duration: t.reveal, stagger: 0.08, ease: t.out}, 0.3)
      // The cover is a GL plane that follows its box, so it grows by transform rather than clip-path.
      .fromTo(cover, {scale: 0.86}, {scale: 1, duration: t.scene, ease: t.inOut, onUpdate: inv}, 0.2)
      .fromTo(focus, {p: 18}, {p: 1, duration: t.scene, ease: t.out, onUpdate: () => { cover.dataset.pixel = focus.p.toFixed(2); inv(); }}, 0.2);
    root.querySelectorAll<HTMLElement>(".wp-shot").forEach(fig => {
      gsap.timeline({scrollTrigger: {trigger: fig, start: "top 85%", toggleActions: "play none none reverse"}})
        .fromTo(fig, {clipPath: "inset(12% 12% 12% 12%)"}, {clipPath: "inset(0% 0% 0% 0%)", duration: t.reveal, ease: t.out})
        .fromTo(fig.querySelector("img"), {scale: 1.15}, {scale: 1, duration: t.scene, ease: t.out}, 0);
    });
    root.querySelectorAll<HTMLElement>(".wp-section").forEach(sec => gsap.from(sec, {opacity: 0, y: 28, duration: t.reveal, ease: t.out, scrollTrigger: {trigger: sec, start: "top 88%", toggleActions: "play none none reverse"}}));
    const facts = root.querySelector<HTMLElement>(".ch-facts");
    if (facts) { facts.classList.remove("is-counted"); ScrollTrigger.create({trigger: facts, start: "top 88%", onEnter: () => facts.classList.add("is-counted"), onLeaveBack: () => facts.classList.remove("is-counted")}); }
    const line = root.querySelector(".next-line");
    if (line) gsap.fromTo(line, {scaleX: 0}, {scaleX: 1, ease: "none", transformOrigin: "0 50%", scrollTrigger: {trigger: ".wp-next", start: "top bottom", end: "bottom bottom", scrub: t.scrub}});
  });
  return () => { mm.revert(); splits.forEach(s => s.revert()); };
}

// About, resume and 404: headings rise, paragraphs marked data-scrub light up word by word. Nothing else moves.
export function mountPage(root: HTMLElement) {
  gsap.registerPlugin(ScrollTrigger, SplitText);
  const splits: SplitText[] = [];
  const mm = gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)", () => {
    root.querySelectorAll<HTMLElement>("[data-rise]").forEach(el => {
      const sp = SplitText.create(el, {type: "lines", mask: "lines"}); splits.push(sp);
      gsap.from(sp.lines, {yPercent: 110, duration: t.reveal, stagger: t.lines, ease: t.out, scrollTrigger: {trigger: el, start: "top 92%"}});
    });
    root.querySelectorAll<HTMLElement>("[data-scrub]").forEach(el => {
      const sp = SplitText.create(el, {type: "words", aria: "none"}); splits.push(sp);
      gsap.fromTo(sp.words, {opacity: 0.15}, {opacity: 1, ease: "none", stagger: 0.1, scrollTrigger: {trigger: el, start: "top 85%", end: "bottom 55%", scrub: t.scrub}});
    });
  });
  return () => { mm.revert(); splits.forEach(s => s.revert()); };
}
