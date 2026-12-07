"use client";
import {useEffect,useRef,useState} from "react";
import gsap from "gsap";
import {Observer} from "gsap/Observer";
import {Photo} from "./photo";
import type {LabAsset} from "@/lib/lab-media";

export function DragField({assets}:{assets:LabAsset[]}){
 const ref=useRef<HTMLDivElement>(null);
 const [list,setList]=useState(false);
 useEffect(()=>{
  if(list || !ref.current)return;
  const el=ref.current,tiles=Array.from(el.querySelectorAll<HTMLElement>(".drag-tile"));
  gsap.registerPlugin(Observer);
  const motion=matchMedia("(prefers-reduced-motion: reduce)");
  let x=0,y=0,vx=0,vy=0,w=0,h=0,dragging=false,frame=0;
  function paint(){
   tiles.forEach((tile,i)=>{const col=i%8,row=Math.floor(i/8),depth=[.83,1,1.17][row%3];
    const px=gsap.utils.wrap(-w,7*w,col*w+x*depth),py=gsap.utils.wrap(-h,5*h,row*h+y);
    tile.style.transform="translate3d("+px+"px,"+py+"px,0) scale("+(.78+depth*.12)+")";});
  }
  function tick(){const dt=Math.min(3,gsap.ticker.deltaRatio(60));if(!dragging){vx*=Math.pow(.89,dt);vy*=Math.pow(.89,dt);x+=vx*dt;y+=vy*dt;}paint();if(Math.abs(vx)+Math.abs(vy)<.3||dragging)gsap.ticker.remove(tick);}
  const measure=()=>{w=Math.max(120,el.clientWidth/4);h=Math.max(100,el.clientHeight/2.5);el.style.setProperty("--tile-w",w+"px");el.style.setProperty("--tile-h",h+"px");paint();};
  const size=new ResizeObserver(measure);size.observe(el);measure();
  const obs=Observer.create({target:el,type:"pointer,touch",onPress:()=>{dragging=true;vx=vy=0;},onDrag:self=>{
    x+=self.deltaX;y+=self.deltaY;vx=gsap.utils.clamp(-34,34,self.velocityX/60);vy=gsap.utils.clamp(-34,34,self.velocityY/60);paint();
  },onRelease:()=>{dragging=false;if(!motion.matches)gsap.ticker.add(tick);}});
  const key=(e:KeyboardEvent)=>{const dirs:Record<string,number[]>={ArrowLeft:[70,0],ArrowRight:[-70,0],ArrowUp:[0,70],ArrowDown:[0,-70]};if(e.key==="Escape"){setList(true);return;}if(dirs[e.key]){e.preventDefault();x+=dirs[e.key][0];y+=dirs[e.key][1];paint();}};
  const wheel=(e:WheelEvent)=>{if(e.shiftKey || Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();x-=e.deltaX||e.deltaY;paint();}};
  el.addEventListener("keydown",key);el.addEventListener("wheel",wheel,{passive:false});
  frame=requestAnimationFrame(measure);
  return()=>{cancelAnimationFrame(frame);size.disconnect();obs.kill();gsap.ticker.remove(tick);el.removeEventListener("keydown",key);el.removeEventListener("wheel",wheel);};
 },[list]);
 return <div className="field-shell"><button className="lab-action" onClick={()=>setList(!list)} aria-expanded={list}>{list?"Return to field":"Show as grid"}</button>
 <div className={list?"drag-list":"drag-field"} ref={ref} tabIndex={0} role="group" aria-label="Bliss demo photos. Drag or use arrow keys. Escape shows them as a grid." data-verb={list?undefined:"DRAG"}>
 {assets.map((a,i)=><div key={a.slot} className="drag-tile"><Photo asset={a} alt={"Bliss demo photo "+(i+1)}/></div>)}</div></div>;
}

