"use client";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect,useLayoutEffect,useRef} from "react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import Lenis from "lenis";

import {moves} from "./catalog";
import type {LabStage} from "./stage";

type LiftSource={image:HTMLImageElement;box:DOMRect};
function RollLabel({word}:{word:string}) {
 return <span className="roll-label" aria-label={word}>{Array.from(word,(ch,i)=><span key={i} aria-hidden="true"><i data-copy={ch} style={{transitionDelay:(i*.02)+"s"}}>{ch===" "?"\u00a0":ch}</i></span>)}</span>;
}
export function LabShell({children}:{children:React.ReactNode}){
 const root=useRef<HTMLDivElement>(null),canvas=useRef<HTMLCanvasElement>(null),stage=useRef<LabStage|null>(null);
 const flight=useRef<LiftSource|null>(null),oldRoute=useRef(""),header=useRef<HTMLElement>(null),ready=useRef(false);
 const path=usePathname();
 useEffect(()=>{
  const host=root.current!,surface=canvas.current!;let live=true,lenis:Lenis|undefined,serial=0;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)"),fine=matchMedia("(pointer:fine)");
  gsap.registerPlugin(ScrollTrigger);
  const tick=(s:number)=>lenis?.raf(s*1000);
  function configure(){
   const generation=++serial;gsap.ticker.remove(tick);lenis?.destroy();lenis=undefined;
   if(!reduced.matches&&fine.matches){lenis=new Lenis({autoRaf:false,syncTouch:false,stopInertiaOnNavigate:true});lenis.on("scroll",ScrollTrigger.update);gsap.ticker.lagSmoothing(0);gsap.ticker.add(tick);}
   if(reduced.matches){stage.current?.dispose();stage.current=null;surface.hidden=true;}
   else if(!stage.current){void import("./stage").then(({createStage})=>{if(!live||serial!==generation)return;surface.hidden=false;const s=createStage(surface);stage.current=s;if(ready.current)s?.bind(host);}).catch(()=>{surface.hidden=true;});}
  }
  configure();reduced.addEventListener("change",configure);fine.addEventListener("change",configure);
  function capture(){
   const frame=host.querySelector<HTMLElement>("[data-lift-image]"),image=frame?.querySelector("img");
   if(frame && image?.complete && image.naturalWidth)flight.current={box:frame.getBoundingClientRect(),image};
  }
  const click=(e:MouseEvent)=>{const target=e.target as Element;
   const row=target.closest<HTMLButtonElement>("[data-trail]");if(row){const on=row.getAttribute("aria-pressed")!=="true";row.setAttribute("aria-pressed",String(on));}
   if(target.closest("[data-lift-link]")&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey){capture();if(!reduced.matches){const caption=target.closest("main")?.querySelector(".print-info,.lift-page a>span");if(caption)gsap.to(caption,{opacity:0,duration:.3});}}
   if(target.closest("a"))host.querySelector("details")?.removeAttribute("open");
   const button=target.closest<HTMLButtonElement>(".wake-toggle");if(button){const on=button.getAttribute("aria-pressed")!=="true";button.setAttribute("aria-pressed",String(on));button.textContent=on?"Back to duotone":"Reveal colour";button.parentElement!.classList.toggle("in-colour",on);}
  };
  const pop=()=>{lenis?.reset();capture();};
  host.addEventListener("click",click,true);window.addEventListener("popstate",pop);
  const pill=host.querySelector<HTMLElement>(".cursor-label")!;let x=0,y=0,tx=0,ty=0;
  const chase=()=>{x+=(tx-x)*.15;y+=(ty-y)*.15;gsap.set(pill,{x,y});if(Math.abs(tx-x)+Math.abs(ty-y)<.3)gsap.ticker.remove(chase);};
  const pointer=(e:PointerEvent)=>{const verb=(e.target as Element).closest<HTMLElement>("[data-verb]")?.dataset.verb;
   if(!verb||e.pointerType!=="mouse"||reduced.matches){pill.hidden=true;gsap.ticker.remove(chase);return;}tx=e.clientX+16;ty=e.clientY+12;if(pill.hidden){x=tx;y=ty;}pill.textContent=verb;pill.hidden=false;gsap.ticker.add(chase);};
  const hide=()=>{pill.hidden=true;gsap.ticker.remove(chase);};host.addEventListener("pointermove",pointer);host.addEventListener("pointerleave",hide);
  function escape(e:KeyboardEvent){if(e.key==="Escape"){const menu=host.querySelector("details[open]");if(menu){menu.removeAttribute("open");menu.querySelector("summary")?.focus();}}}
  window.addEventListener("keydown",escape);
  if(process.env.NODE_ENV==="development")window.__qa={seek:y=>{if(lenis)lenis.scrollTo(y,{immediate:true});else window.scrollTo(0,y);},stats:()=>({draws:0,lost:false,...stage.current?.stats(),webgl:!!stage.current?.available(),scrolling:lenis?"lenis":"native"})};
  return()=>{live=false;host.removeEventListener("click",click,true);host.removeEventListener("pointermove",pointer);host.removeEventListener("pointerleave",hide);gsap.ticker.remove(chase);window.removeEventListener("popstate",pop);window.removeEventListener("keydown",escape);reduced.removeEventListener("change",configure);fine.removeEventListener("change",configure);gsap.ticker.remove(tick);lenis?.destroy();stage.current?.dispose();stage.current=null;delete window.__qa;};
 },[]);
 useLayoutEffect(()=>{
  const host=root.current!;const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const from=flight.current;flight.current=null;
  let raf=0;const changed=oldRoute.current!==path;oldRoute.current=path;
  if(path==="/lab/print")window.scrollTo(0,0);
  if(from&&changed&&path==="/lab"){document.getElementById("r14")?.scrollIntoView();}
  if(from&&changed&&!reduced){
   const target=host.querySelector<HTMLElement>("[data-lift-image]");
   if(target&&stage.current?.available()){const box=target.getBoundingClientRect();target.style.opacity="0";
    const info=host.querySelector(".print-info");info?.classList.add("landing");
    stage.current.animateLift(from.image,from.box,box,()=>{target.style.opacity="";if(info){info.classList.remove("landing");gsap.fromTo(info,{y:18,opacity:0},{y:0,opacity:1,duration:.9,ease:"expo.out",clearProps:"transform,opacity"});}});}
  }
  // Bind only after the sheet has hydrated: painting marks nodes, which must not happen before React owns them.
  ready.current=false;
  const rebind=()=>{ready.current=true;stage.current?.bind(host);};window.addEventListener("lab-sheet-ready",rebind);

  let last=window.scrollY;const nav=header.current!;
  nav.classList.remove("tucked");const sections=Array.from(host.querySelectorAll<HTMLElement>(".study"));
  const counter=nav.querySelector<HTMLElement>(".lab-counter i");let active=-1;
  const scroll=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{
   const y=window.scrollY;if(Math.abs(y-last)>3){nav.classList.toggle("tucked",y>last&&y>120&&!nav.matches(":focus-within")&&!nav.querySelector("details[open]"));last=y;}
   const i=sections.findLastIndex(s=>s.getBoundingClientRect().top<innerHeight*.5);
   if(i!==active&&counter){active=i;gsap.to(counter,{yPercent:-100*Math.max(0,i)/14,duration:reduced?0:.45,ease:"expo.out",overwrite:true});}
  });};window.addEventListener("scroll",scroll,{passive:true});scroll();
  return()=>{window.removeEventListener("lab-sheet-ready",rebind);cancelAnimationFrame(raf);window.removeEventListener("scroll",scroll);};
 },[path]);
 return <div ref={root} className="press-design motion-lab"><a className="lab-skip" href="#lab-content">Skip navigation</a>
 <header ref={header} className="lab-nav"><Link href="/lab" className="lab-mark">Resolve<span> / Motion lab</span></Link>
 <div className="lab-counter" aria-hidden="true"><i>{moves.map((_,i)=><b key={i}>R{String(i+1).padStart(2,"0")}</b>)}</i></div>
 <nav><Link href="/lab/compositions" aria-label="Hero stills"><RollLabel word="Hero stills"/></Link><details><summary aria-label="Move index"><RollLabel word="Move index"/></summary><div>{moves.map(([m],i)=><Link key={m} href={"/lab#r"+(i+1)}>R{String(i+1).padStart(2,"0")} <span>{m}</span></Link>)}</div></details></nav></header>
 <div id="lab-content" tabIndex={-1}>{children}</div><canvas ref={canvas} aria-hidden="true" className="lab-gpu"/><span hidden className="cursor-label" aria-hidden="true"/></div>;
}

