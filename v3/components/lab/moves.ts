import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {SplitText} from "gsap/SplitText";
import {Flip} from "gsap/Flip";
import {motionTokens as t} from "./catalog";

export function mountMoves(root:HTMLElement){
 gsap.registerPlugin(ScrollTrigger,SplitText,Flip);
 const mm=gsap.matchMedia();
 mm.add("(prefers-reduced-motion: no-preference)",()=>{
  const splits:SplitText[]=[];
  const clean:Array<()=>void>=[];
  const scoped=<T extends HTMLElement>(s:string)=>root.querySelector<T>(s);
  function scrub(el:Element,animation:gsap.core.Animation,start="top 85%",end="center 42%"){
    return ScrollTrigger.create({trigger:el,start,end,scrub:t.scrub,animation,invalidateOnRefresh:true});
  }
  const ctx=gsap.context(()=>{
    root.querySelectorAll<HTMLElement>("[data-rise]").forEach(el=>{
      const split=SplitText.create(el,{type:"lines",mask:"lines"}); splits.push(split);
      gsap.from(split.lines,{yPercent:110,stagger:t.lines,duration:t.reveal,ease:t.out,scrollTrigger:{trigger:el,start:"top 98%",toggleActions:"play none none reverse"}});
    });
    const slats=Array.from(root.querySelectorAll(".slats i"));
    if(slats.length) scrub(scoped(".blinds")!,gsap.to(slats,{scaleY:0,transformOrigin:"50% 50%",ease:"none",stagger:{each:.07,from:"center"}}));
    const expand=scoped(".expand-frame");
    if(expand){
      const small=scoped(".expand-guide")!;
      const start=Flip.fit(expand,small,{scale:true,getVars:true}) as gsap.TweenVars;
      const tl=gsap.timeline().fromTo(expand,start,{x:0,y:0,scaleX:1,scaleY:1,ease:"none"})
        .fromTo(expand.querySelector("img"),{scale:1.15},{scale:1,ease:"none"},0);
      scrub(expand.parentElement!,tl);
    }
    const bend=scoped(".bend-frame");
    if(bend){const skew=gsap.quickTo(bend,"skewY",{duration:.32,ease:t.snap}); const rest=gsap.delayedCall(.09,()=>skew(0)).pause();
     ScrollTrigger.create({trigger:bend,start:"top bottom",end:"bottom top",onUpdate:self=>{skew(gsap.utils.clamp(-6,6,self.getVelocity()/470));rest.restart(true);},onLeave:()=>skew(0),onLeaveBack:()=>skew(0)});}
    const words=scoped("[data-words]");
    if(words){const split=SplitText.create(words,{type:"words"});splits.push(split);scrub(words,gsap.fromTo(split.words,{opacity:.15},{opacity:1,ease:"none",stagger:.12}),"top 76%","bottom 42%");}
    root.querySelectorAll<HTMLElement>("[data-digit]").forEach(col=>gsap.fromTo(col,{yPercent:0},{yPercent:-Number(col.dataset.digit)*10,duration:t.reveal,ease:t.out,scrollTrigger:{trigger:col.closest(".ledger"),start:"top 78%",toggleActions:"play none none reset"}}));
    const path=root.querySelector<SVGPathElement>(".draw-page path");
    if(path){const len=path.getTotalLength();scrub(path.closest(".draw-page")!,gsap.fromTo(path,{strokeDasharray:len,strokeDashoffset:len},{strokeDashoffset:0,ease:"none"}));}
  },root);
  function trail(){
   const list=scoped(".trail-list"),print=scoped(".trailing-print");
   if(!list||!print || !matchMedia("(hover:hover)").matches)return;
   const setX=gsap.quickSetter(print,"x","px"), setY=gsap.quickSetter(print,"y","px");
   let x=0,y=0,tx=0,ty=0;
   const tick=()=>{const dx=tx-x,dy=ty-y;x+=dx*.12;y+=dy*.12;setX(x);setY(y);gsap.set(print,{skewY:gsap.utils.clamp(-6,6,dx*.06)});if(Math.abs(dx)+Math.abs(dy)<.3)gsap.ticker.remove(tick);};
   const move=(e:PointerEvent|FocusEvent)=>{const row=(e.target as Element).closest<HTMLElement>("[data-trail]");if(!row)return;
    const rect=list.getBoundingClientRect();tx=e instanceof PointerEvent?e.clientX-rect.left:rect.width*.62;ty=e instanceof PointerEvent?e.clientY-rect.top:row.offsetTop+25;
    tx=gsap.utils.clamp(0,rect.width-print.offsetWidth,tx+18);ty=gsap.utils.clamp(0,rect.height-print.offsetHeight,ty-print.offsetHeight/2);
    if(!print.classList.contains("show")){x=tx;y=ty;}print.classList.add("show");
    Array.from(print.children).forEach((el,i)=>(el as HTMLElement).hidden=i!==Number(row.dataset.trail));gsap.ticker.add(tick);};
   const leave=()=>{print.classList.remove("show");gsap.ticker.remove(tick);};
   list.addEventListener("pointermove",move);list.addEventListener("focusin",move);list.addEventListener("pointerleave",leave);list.addEventListener("focusout",leave);
   clean.push(()=>{leave();list.removeEventListener("pointermove",move);list.removeEventListener("focusin",move);list.removeEventListener("pointerleave",leave);list.removeEventListener("focusout",leave);});
  }trail();
  return ()=>{ctx.revert();splits.forEach(s=>s.revert());clean.forEach(f=>f());};
 });
 mm.add("(min-width: 701px) and (prefers-reduced-motion: no-preference)",()=>{
  const win=root.querySelector<HTMLElement>(".strip-window"),track=root.querySelector<HTMLElement>(".strip");
  if(!win||!track)return;
  const distance=()=>Math.max(0,track.scrollWidth-win.clientWidth);
  const tl=gsap.timeline({scrollTrigger:{trigger:win,pin:true,start:"center center",end:()=>"+="+distance(),scrub:t.scrub,invalidateOnRefresh:true}});
  tl.to(track,{x:()=>-distance(),ease:"none"},0).to(".strip-under",{x:()=>-distance()*.6,ease:"none"},0)
    .fromTo(track.querySelectorAll("img"),{xPercent:-3,scale:1.12},{xPercent:3,scale:1.12,ease:"none"},0);
 });
 return ()=>mm.revert();
}

