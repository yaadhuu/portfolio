"use client";
import {useEffect,useRef} from "react";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {mountMoves} from "./moves";
export function MoveSheet({children,className,id}:{children:React.ReactNode;className:string;id?:string}){
 const ref=useRef<HTMLElement>(null);
 useEffect(()=>{
  let mounted=true,dispose:undefined|(()=>void);
  void document.fonts.ready.then(()=>{if(mounted&&ref.current){dispose=mountMoves(ref.current);ScrollTrigger.refresh();window.dispatchEvent(new Event("lab-sheet-ready"));}});
  return()=>{mounted=false;dispose?.();};
 },[]);
 return <main ref={ref} className={className} id={id}>{children}</main>;
}

