import {MoveSheet} from "@/components/lab/move-sheet";
import Link from "next/link";
import {mediaSlot} from "@/lib/lab-media";
import {Photo} from "@/components/lab/photo";
import {moves} from "@/components/lab/catalog";
import {DragField} from "@/components/lab/drag-field";

const samples = [1,2,3,4,5].map(n=>"interests/interest-0"+n+"/01.jpg");
const labels = [1,2,3,4,5].map(n=>"Interest 0"+n+" placeholder");
const more = [["CompParity","compparity"],["Ozilly","ozilly"],["OCR glasses","ocr-glasses"],["PrimeTrade CLI","primetrade"],["DevOS","devos"]] as const;
export default function MotionLab(){
 const assets=samples.map(mediaSlot), shot=(slot:string)=>mediaSlot(slot), rows=more.map(([,slug])=>mediaSlot(slug+"/cover.jpg"));
 const art=[
   <div className="opening" key="r1"><Photo asset={shot("bliss/thumb-41.jpg")} priority alt="Photo from the Bliss demo library: a road through a pine forest"/><div className="opening-shade"/><h1 data-rise>Motion<br/>studies.</h1></div>,
   <div className="blinds lab-frame is-diagram" key="r2"><Photo asset={shot("trueflood/cover.jpg")} alt="Illustration: TrueFlood river level crossing its alert threshold"/><div className="slats" aria-hidden="true">{Array.from({length:10},(_,i)=><i key={i}/>)}</div></div>,
   <div data-gpu="resolve" className="lab-frame gpu-frame" key="r3"><Photo asset={shot("bliss/cover.jpg")} alt="Bliss demo landing page"/></div>,
   <div data-gpu="wake" data-verb="TRY" className="lab-frame gpu-frame wake" key="r4"><Photo asset={shot("bliss/thumb-33.jpg")} alt="Photo from the Bliss demo library"/><button className="lab-action wake-toggle" aria-pressed="false">Reveal colour</button></div>,
   <div className="expand-space" key="r5"><div aria-hidden="true" className="expand-guide"/><div className="lab-frame expand-frame is-diagram"><Photo asset={shot("lyra/cover.jpg")} alt="Illustration: a spectrogram turning into piano-roll notes"/></div></div>,
   <div className="bend-space" key="r6"><div className="lab-frame bend-frame is-diagram"><Photo asset={shot("fedsentry/cover.jpg")} alt="Illustration: five federated clients, one poisoned client rejected"/></div></div>,
   <div className="strip-window" key="r7" tabIndex={0} aria-label="Five interest placeholders"><div className="strip-under" aria-hidden="true">Interests</div><div className="strip">{assets.map((a,i)=><figure key={a.slot}><div className="lab-frame"><Photo asset={a} alt={labels[i]}/></div><figcaption>Interest 0{i+1} <span>TODO(owner)</span></figcaption></figure>)}</div></div>,
   <div className="words-page" key="r8"><p data-words>Building intelligent systems from neural architectures to scalable interfaces.</p></div>,
   <div className="trail-list" key="r9">{rows.map((a,i)=><button key={a.slot} data-trail={i}>{more[i][0]}<span>0{i+1}</span><span className="inline-print"><Photo asset={a} alt=""/></span></button>)}<div className="trailing-print" aria-hidden="true">{rows.map(a=><div className="lab-frame" key={a.slot}><Photo asset={a}/></div>)}</div></div>,
   <div className="ledger" key="r10"><small>LeetCode · 04 Dec 2026</small>{[[227,"problems solved"],[42,"days · longest streak"]].map(([n,label])=><div key={n}><strong aria-label={String(n)}>{String(n).split("").map((d,i)=><span className="digit" aria-hidden="true" key={i}><i data-digit={d} style={{"--end":Number(d)} as React.CSSProperties}>{Array.from({length:10},(_,j)=><b key={j}>{j}</b>)}</i></span>)}</strong><p>{label}</p></div>)}</div>,
   <div className="draw-page" key="r11"><div className="lab-frame is-diagram"><Photo asset={shot("studymind/cover.jpg")} alt="StudyMind retrieval pipeline: PDF, chunks, MiniLM and BM25, RRF, Llama 3.3 70B"/></div><svg viewBox="0 0 800 400" preserveAspectRatio="none" aria-hidden="true"><path d="M25 345 C155 342 159 230 286 239 S435 311 474 211 S602 88 768 103 M738 87 L771 103 L746 125"/></svg><span>Source, p. 3</span></div>,
   <div data-gpu="sand" className="sand-page" data-verb="TRY" key="r12"><strong>YADHU</strong><button className="lab-action scatter">Scatter type</button></div>,
   <DragField key="r13" assets={Array.from({length:48},(_,i)=>mediaSlot("bliss/thumb-"+String(i+1).padStart(2,"0")+".jpg"))}/>,
   <div className="lift-page" key="r14"><Link href="/lab/print" data-lift-link data-verb="VIEW"><div className="lab-frame lift-image is-diagram" data-lift-image><Photo asset={shot("trueflood/shot-01.png")} alt="Open the TrueFlood system diagram"/></div><span>Open TrueFlood <span aria-hidden="true">↗</span></span></Link></div>,
 ];
 return <MoveSheet className="lab-main" id="lab-top">{moves.map(([name,tokens,instruction],i)=><section className={"study study-"+(i+1)} key={name} id={"r"+(i+1)} aria-label={"R"+(i+1)+" "+name}>
   <div className="study-title"><small>R{String(i+1).padStart(2,"0")} / 14</small><h2>{name}</h2><code>{tokens}</code></div>
   <div className="study-art">{art[i]}</div><p className="study-note">{instruction}</p>
 </section>)}<Link className="lab-end" href="/lab/compositions">Review three hero stills <span>↗</span></Link></MoveSheet>;
}

