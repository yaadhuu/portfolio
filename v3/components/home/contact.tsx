"use client";
import {useEffect, useRef, useState} from "react";
import gsap from "gsap";
import {person, links} from "@/lib/home-content";
import {scrollTop} from "./shell";

function Clock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", {timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit", second: "2-digit"});
    const tick = () => setTime(format.format(new Date()));
    tick(); const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <small className="contact-clock">Kerala, IST <time suppressHydrationWarning>{time || "--:--:--"}</time></small>;
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [solved, setSolved] = useState(false);
  const area = useRef<HTMLDivElement>(null), lost = useRef<HTMLSpanElement>(null), gap = useRef<HTMLSpanElement>(null);
  const done = useRef(false);

  async function copy() {
    try { await navigator.clipboard.writeText(person.email); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard blocked: mailto still works */ }
  }

  // The lost E: drag it into the gap (within 6vw) or press the button.
  function putBack() {
    const e = lost.current, g = gap.current;
    if (!e || !g || done.current) return;
    done.current = true;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const from = e.getBoundingClientRect(), to = g.getBoundingClientRect();
    const x = Number(gsap.getProperty(e, "x")) + to.left + to.width / 2 - (from.left + from.width / 2);
    const y = Number(gsap.getProperty(e, "y")) + to.top + to.height / 2 - (from.top + from.height / 2);
    gsap.to(e, {x, y, rotation: 0, scale: 1, duration: reduced ? 0 : 0.45, ease: "power4.out", onComplete: () => {
      setSolved(true);
      window.dispatchEvent(new Event("stage:invalidate"));
      if (reduced) return;
      gsap.fromTo(".flash", {scaleX: 0, transformOrigin: "0 50%"}, {scaleX: 1, duration: 0.15, ease: "power3.in", onComplete: () => { gsap.to(".flash", {scaleX: 0, transformOrigin: "100% 50%", duration: 0.15, ease: "power3.out"}); }});
      gsap.fromTo(".contact", {"--glow": 1}, {"--glow": 0, duration: 1.2, ease: "power3.inOut"});
      gsap.fromTo(".contact-tag span", {yPercent: 110, y: 0}, {yPercent: 0, y: 0, duration: 0.9, ease: "expo.out", delay: 0.2});
    }});
  }

  useEffect(() => {
    const e = lost.current!;
    gsap.set(e, {rotation: 14, scale: 0.5, transformOrigin: "50% 60%"});
    let dragging = false, sx = 0, sy = 0, ox = 0, oy = 0;
    const down = (ev: PointerEvent) => { if (done.current) return; dragging = true; e.setPointerCapture(ev.pointerId); sx = ev.clientX; sy = ev.clientY; ox = Number(gsap.getProperty(e, "x")); oy = Number(gsap.getProperty(e, "y")); gsap.to(e, {scale: 0.8, rotation: 6, duration: 0.25, ease: "power4.out"}); };
    const move = (ev: PointerEvent) => { if (dragging) gsap.set(e, {x: ox + ev.clientX - sx, y: oy + ev.clientY - sy}); };
    const up = () => {
      if (!dragging) return; dragging = false;
      const a = e.getBoundingClientRect(), b = gap.current!.getBoundingClientRect();
      const dist = Math.hypot(a.left + a.width / 2 - b.left - b.width / 2, a.top + a.height / 2 - b.top - b.height / 2);
      if (dist < innerWidth * 0.06 + b.width / 2) putBack();
      else gsap.to(e, {x: 0, y: 0, rotation: 14, scale: 0.5, duration: 0.6, ease: "expo.out"});
    };
    e.addEventListener("pointerdown", down); e.addEventListener("pointermove", move); e.addEventListener("pointerup", up); e.addEventListener("pointercancel", up);
    return () => { e.removeEventListener("pointerdown", down); e.removeEventListener("pointermove", move); e.removeEventListener("pointerup", up); e.removeEventListener("pointercancel", up); };
  }, []);

  return <footer className={"contact" + (solved ? " is-solved" : "")} id="contact" data-chapter="11" aria-labelledby="contact-title">
    <div className="contact-top">
      <small id="contact-title">06 / Contact</small>
      <div className="contact-mail">
        <a href={"mailto:" + person.email}>{person.email}</a>
        <button type="button" onClick={copy} aria-live="polite">{copied ? "Copied" : "Copy"}</button>
      </div>
      <ul className="contact-links">
        {links.map(([label, href]) => <li key={label}><a href={href} target="_blank" rel="noopener noreferrer">{label} ↗</a></li>)}
        <li><a href="/resume">Resume</a></li>
      </ul>
      <div className="contact-meta"><Clock/><button type="button" onClick={() => scrollTop()}>Back to top ↑</button></div>
    </div>
    <div className="sand" ref={area} data-gpu="sand" data-verb={solved ? undefined : "DRAG"}>
      <strong aria-hidden="true">
        <span data-sand="on">Y</span><span data-sand={solved ? "on" : "off"} ref={gap} className="sand-gap">E</span>
        {Array.from("ADHU", ch => <span key={ch} data-sand="on">{ch}</span>)}
      </strong>
      <span className="lost-e" ref={lost} aria-hidden="true">E</span>
    </div>
    <div className="contact-end">
      <button type="button" className="put-e" onClick={putBack} disabled={solved}>{solved ? "The E is back: YEADHU" : "Put the E back"}</button>
      <p className="contact-tag" aria-hidden={!solved}><span>{person.tagline}</span></p>
    </div>
    <div className="flash" aria-hidden="true"/>
  </footer>;
}
