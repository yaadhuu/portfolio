"use client";
import { useEffect, useRef, useState } from "react";

export default function Sculpture() {
 const canvas = useRef<HTMLCanvasElement>(null);
 const [shape, setShape] = useState(38);
 const [playing, setPlaying] = useState(false);
 useEffect(() => {
  const el = canvas.current;
  if (!el) return;
  const ctx = el.getContext("2d");
  if (!ctx) return;
  const media = matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0, visible = true, angle = 0.38;
  const draw = () => {
   const width = el.clientWidth, height = el.clientHeight;
   const dpr = Math.min(devicePixelRatio || 1, 2);
   if (el.width !== width*dpr || el.height !== height*dpr) { el.width=width*dpr; el.height=height*dpr; }
   ctx.setTransform(dpr,0,0,dpr,0,0); ctx.clearRect(0,0,width,height);
   const scale = Math.min(width,height)*.31;
   const rings: {z:number; points:number[][]; shade:number}[] = [];
   for(let i=0;i<80;i++) {
    const u=i/80*Math.PI*2, pts:number[][]=[]; let depth=0;
    for(let j=0;j<=100;j++) {
     const v=j/100*Math.PI*2, twist=shape/100;
     const r=.37+twist*.18*Math.cos(u*3);
     let x=(1+r*Math.cos(v))*Math.cos(u), y=(1+r*Math.cos(v))*Math.sin(u), z=r*Math.sin(v)+twist*.18*Math.sin(u*3);
     const xx=x*Math.cos(angle)-z*Math.sin(angle), zz=x*Math.sin(angle)+z*Math.cos(angle);
     x=xx; z=zz;
     const yy=y*.7-z*.714; z=y*.714+z*.7; y=yy;
     const rx=x*.94-y*.342, ry=x*.342+y*.94;
     pts.push([width/2+rx*scale,height/2+ry*scale]); depth+=z;
    }
    rings.push({z:depth/101,points:pts,shade:i/80});
   }
   rings.sort((a,b)=>a.z-b.z);
   rings.forEach(r=>{ctx.beginPath();r.points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.closePath();ctx.fillStyle=`rgba(32,65,223,${.035+(r.z+1)*.02})`;ctx.fill();ctx.strokeStyle=`rgba(25,57,219,${.35+(r.z+1)*.22})`;ctx.lineWidth=.8;ctx.stroke();});
  };
  const tick=()=>{frame=0;if(playing&&!media.matches&&visible&&!document.hidden){angle+=.004;draw();frame=requestAnimationFrame(tick);}};
  const start=()=>{cancelAnimationFrame(frame);draw();if(playing&&!media.matches&&visible&&!document.hidden)frame=requestAnimationFrame(tick);};
  const observer=new ResizeObserver(start);observer.observe(el);
  const intersection=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;start();});intersection.observe(el);
  document.addEventListener("visibilitychange",start);media.addEventListener("change",start);start();
  return()=>{cancelAnimationFrame(frame);observer.disconnect();intersection.disconnect();document.removeEventListener("visibilitychange",start);media.removeEventListener("change",start);};
 },[shape,playing]);
 return <div className="sculpture"><div className="art-coordinate">Fig. A — Form follows curiosity</div><canvas ref={canvas} role="img" aria-label="An original cobalt blue mathematical sculpture formed from eighty interwoven rings"/><div className="sculpture-controls"><label htmlFor="shape">Reshape the idea</label><input id="shape" type="range" min="0" max="100" value={shape} onChange={e=>setShape(Number(e.target.value))}/><button type="button" onClick={()=>setPlaying(!playing)} aria-pressed={playing}>{playing ? "Pause" : "Rotate"}<span aria-hidden="true">{playing?"Ⅱ":"↻"}</span></button></div></div>;
}
