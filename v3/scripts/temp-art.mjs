// Renders the temporary project visuals in public/media/_temp from facts in
// codex/PORTFOLIO_PLAN.md section 9. Every image is labelled ILLUSTRATION or
// SCRIPTED DEMO where that is true. Run: node scripts/temp-art.mjs
import {chromium} from "@playwright/test";
import path from "node:path";
import {readFileSync} from "node:fs";

const out = path.resolve("public/media/_temp");
const font = f => "data:font/woff2;base64,"+readFileSync(path.resolve("node_modules", f)).toString("base64");
const C = {paper:"#EEECE6", ink:"#121212", blue:"#233ABB", teal:"#0E7C86", red:"#E2361B", plum:"#7A3B69", yellow:"#E8C93A", grey:"#3A3A3A", rule:"#12121233"};

const css = `
@font-face{font-family:D;src:url(${font("@fontsource/barlow-condensed/files/barlow-condensed-latin-600-normal.woff2")})}
@font-face{font-family:B;src:url(${font("@fontsource-variable/source-sans-3/files/source-sans-3-latin-wght-normal.woff2")});font-weight:200 900}
*{box-sizing:border-box;margin:0}
body{width:var(--w);height:var(--h);background:${C.paper};color:${C.ink};font:400 26px/1.3 B,sans-serif;overflow:hidden;position:relative}
.m{font:500 19px/1.3 "Courier New",monospace;letter-spacing:.06em;text-transform:uppercase}
.d{font-family:D;letter-spacing:-.03em;line-height:.9}
.frame{position:absolute;inset:56px;display:flex;flex-direction:column}
.top,.foot{display:flex;justify-content:space-between;align-items:baseline;gap:24px}
.top{border-bottom:1px solid ${C.rule};padding-bottom:14px}.foot{border-top:1px solid ${C.rule};padding-top:14px}
.art{flex:1;position:relative}
svg text{font-family:"Courier New",monospace}.lab{letter-spacing:.06em}
.box{fill:${C.paper};stroke:${C.ink};stroke-width:2}
.lab{font-size:20px;fill:${C.ink}}
.big{font:600 44px D;letter-spacing:-.01em;fill:${C.ink}}
`;
const page = (w,h,body,script="") => `<!doctype html><html><head><style>:root{--w:${w}px;--h:${h}px}${css}</style></head><body>${body}<script>${script}</script></body></html>`;
const shell = (title,tag,art,foot) => `<div class="frame"><div class="top"><span class="d" style="font-size:64px">${title}</span><span class="m">${tag}</span></div><div class="art">${art}</div><div class="foot m">${foot}</div></div>`;

// Boxes and arrows laid out left to right. steps: [label, sublabel, accent?]
function flow(steps, {w=1488, y=250, h=170, accent=C.ink}={}){
  const gap=58, bw=(w-gap*(steps.length-1))/steps.length;
  return steps.map(([a,b,hot],i)=>{const x=i*(bw+gap);
    const arrow=i<steps.length-1?`<path d="M${x+bw+8} ${y+h/2} h${gap-22}" stroke="${C.ink}" stroke-width="2" marker-end="url(#ar)"/>`:"";
    return `<rect class="box" x="${x}" y="${y}" width="${bw}" height="${h}" ${hot?`style="fill:${accent};stroke:${accent}"`:""}/>
     <text class="big" x="${x+22}" y="${y+62}" ${hot?`style="fill:${C.paper}"`:""}>${a}</text>
     <text class="lab" x="${x+22}" y="${y+h-26}" ${hot?`style="fill:${C.paper}"`:""}>${b}</text>${arrow}`;}).join("");
}
const svg = (inner,w=1488,h=760) => `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="position:absolute;inset:0"><defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="9" markerHeight="9" orient="auto"><path d="M0 0 10 5 0 10z" fill="${C.ink}"/></marker></defs>${inner}</svg>`;

// Seeded random so re-runs give identical files.
const seeded = `let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;`;

const jobs = [];
const add = (file,w,h,html) => jobs.push({file,w,h,html});

// TrueFlood: river level crossing a threshold.
{
  const pts=[];let v=.32;
  for(let i=0;i<=72;i++){v+=Math.sin(i*.37)*.012+Math.sin(i*.11)*.01+(i>40&&i<58?.018:0)-(i>58?.022:0);pts.push([i/72*1488,700-v*640]);}
  const th=700-.62*640, cross=pts.findIndex(p=>p[1]<th);
  const line=pts.map((p,i)=>(i?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1)).join(" ");
  const fill=line+` L1488 760 L0 760Z`;
  const grid=Array.from({length:6},(_,i)=>`<path d="M0 ${130+i*114}H1488" stroke="${C.rule}"/>`).join("");
  const art=svg(`${grid}<path d="${fill}" fill="${C.teal}" opacity=".16"/><path d="${line}" fill="none" stroke="${C.teal}" stroke-width="5"/>
   <path d="M0 ${th}H1488" stroke="${C.red}" stroke-width="2" stroke-dasharray="12 10"/><text class="lab" x="0" y="${th-14}" style="fill:${C.red}">THRESHOLD</text>
   <circle cx="${pts[cross][0]}" cy="${th}" r="13" fill="${C.red}"/>
   <g transform="translate(${pts[cross][0]-420} ${th-200}) rotate(-4)"><rect width="360" height="92" fill="none" stroke="${C.red}" stroke-width="4"/><text x="22" y="58" style="font:600 46px D;fill:${C.red};letter-spacing:.02em">ALERT · RULE FIRED</text></g>`);
  add("trueflood/cover.jpg",1600,1000,page(1600,1000,shell("TrueFlood","Illustration · not gauge data",art,"<span>River level, 2 days ahead</span><span>Rules decide · model advises</span>")));
  const art2=svg(flow([["ESP32","Wokwi · simulated"],["MQTT","sensor readings"],["Flask","+ SQLite"],["Rules","alert + reason",1],["Alerts","WhatsApp · SMS"]],{accent:C.teal,y:120})+
   `<path d="M${1488*.6+40} 290 v120" stroke="${C.ink}" stroke-width="2" stroke-dasharray="6 6" marker-end="url(#ar)" transform="rotate(180 ${1488*.6+40} 350)"/>
   <rect class="box" x="${1488*.6-250}" y="430" width="560" height="140" style="stroke-dasharray:8 6"/><text class="big" x="${1488*.6-228}" y="490">Random Forest</text><text class="lab" x="${1488*.6-228}" y="545">advises only · USGS 05389500</text>
   <text x="0" y="700" style="font:600 92px D;letter-spacing:0"><tspan style="fill:${C.teal}">F1 0.90</tspan><tspan dx="40">recall 99%</tspan></text><text class="lab" x="0" y="740">real-data track · persistence baseline F1 0.85 · time-series CV</text>`);
  add("trueflood/shot-01.png",1600,1000,page(1600,1000,shell("TrueFlood","System diagram",art2,"<span>38 tests in CI · Docker</span><span>Built with Farukh Hussain</span>")));
}

// FedSentry: five clients, one poisoned, robust aggregation.
{
  const cx=1488/2, clients=[0,1,2,3,4].map(i=>[120+i*312,150]);
  const art=svg(clients.map(([x,y],i)=>{const bad=i===2;return `<rect x="${x-110}" y="${y-70}" width="220" height="150" class="box" ${bad?`style="stroke:${C.red};stroke-dasharray:10 8"`:""}/>
    <text class="lab" x="${x-90}" y="${y-30}">CLIENT ${i+1}</text>
    <rect x="${x-90}" y="${y+10}" width="${bad?40:150-(i*13)%50}" height="22" fill="${bad?C.red:C.grey}"/>
    <path d="M${x} ${y+90} L${cx+(x-cx)*.18} 470" stroke="${bad?C.red:C.ink}" stroke-width="2" ${bad?'stroke-dasharray="6 8"':""} marker-end="url(#ar)"/>
    ${bad?`<text class="lab" x="${x-90}" y="${y+62}" style="fill:${C.red}">LABEL FLIP</text>`:""}`;}).join("")+
   `<rect x="${cx-300}" y="480" width="600" height="160" fill="${C.grey}"/><text class="big" x="${cx-270}" y="545" style="fill:${C.paper}">Robust aggregation</text><text class="lab" x="${cx-270}" y="610" style="fill:${C.paper}">client 3 rejected · model steady</text>`);
  add("fedsentry/cover.jpg",1600,1000,page(1600,1000,shell("FedSentry","Illustration",art,"<span>Federated intrusion detection · Edge-IIoTset</span><span>Figures pending owner</span>")));
  const art2=svg(flow([["LightGBM","triage"],["Three-stream","federated network",1],["Open-set gate","zero-day"]],{accent:C.grey,y:140})+
    `<text class="lab" x="0" y="470">AGGREGATION</text>`+["FedAvg","FedProx","FedAvgM"].map((t,i)=>`<rect class="box" x="${i*260}" y="490" width="230" height="90"/><text class="big" x="${i*260+20}" y="550">${t}</text>`).join("")+
    `<rect class="box" x="840" y="490" width="648" height="90" style="stroke-dasharray:8 6"/><text class="big" x="862" y="550">Differential-privacy noise</text>`);
  add("fedsentry/shot-01.png",1600,1000,page(1600,1000,shell("FedSentry","Pipeline",art2,"<span>FastAPI dashboard</span><span>Capstone · TODO(owner) confirm v10</span>")));
}

// StudyMind: retrieval pipeline and a cited answer.
{
  const art=svg(flow([["PDF","PyMuPDF"],["Chunks","500 characters"],["Retrieve","MiniLM + BM25"],["RRF","top 3 chunks",1],["Answer","Llama 3.3 70B"]],{accent:C.ink,y:170})+
    `<path d="M0 520H1488" stroke="${C.rule}"/><text x="0" y="640" style="font:600 120px D;fill:${C.ink}">recall@3 · MRR</text><text class="lab" x="0" y="700">33-question test set · 12 tests in CI · Groq API · ChromaDB</text>
    <rect x="1180" y="560" width="300" height="110" fill="${C.yellow}"/><text class="big" x="1200" y="630">cites p. 3</text>`);
  add("studymind/cover.jpg",1600,1000,page(1600,1000,shell("StudyMind AI","Retrieval pipeline",art,"<span>Q&amp;A · quiz · summary · simple explanation</span><span>FastAPI</span>")));
  const lines=Array.from({length:17},(_,i)=>`<rect x="${900}" y="${110+i*34}" width="${[480,520,500,450,530,300][i%6]}" height="12" fill="${i===9?C.ink:"#12121244"}"/>`).join("");
  const art2=svg(`<rect x="860" y="40" width="620" height="700" fill="#fff" stroke="${C.rule}"/><text class="lab" x="1400" y="720">P. 3</text>
    <rect x="890" y="${110+9*34-12}" width="560" height="36" fill="${C.yellow}" opacity=".75"/>${lines}
    <text class="lab" x="0" y="80">QUESTION</text><rect x="0" y="100" width="700" height="18" fill="${C.ink}"/><rect x="0" y="134" width="460" height="18" fill="${C.ink}"/>
    <text class="lab" x="0" y="250">ANSWER</text>${[620,700,560,680,400].map((w,i)=>`<rect x="0" y="${270+i*36}" width="${w}" height="14" fill="#12121288"/>`).join("")}
    <path d="M410 440 C620 440 640 ${110+9*34} 880 ${110+9*34+6}" fill="none" stroke="${C.ink}" stroke-width="2" marker-end="url(#ar)"/><rect x="330" y="420" width="80" height="40" fill="${C.ink}"/><text x="342" y="448" style="font-size:20px;fill:${C.paper}">p. 3</text>`);
  add("studymind/shot-01.png",1600,1000,page(1600,1000,shell("StudyMind AI","Scripted demo",art2,"<span>Every answer cites its page</span><span>Hybrid vector + BM25</span>")));
}

// Lyra: CQT spectrogram becoming a piano roll (drawn in-page).
const lyraScript = seeded+`
const c=document.getElementById('c'),x=c.getContext('2d'),W=c.width,H=c.height,bins=84,cols=180,bw=W/cols,bh=H/bins;
const notes=[];for(let i=0;i<46;i++){const p=10+Math.floor(rnd()*60),st=Math.floor(rnd()*cols),len=4+Math.floor(rnd()*18);notes.push([p,st,len]);}
const split=${"cols*.56"};
x.fillStyle='${C.paper}';x.fillRect(0,0,W,H);
for(let col=0;col<cols;col++)for(let b=0;b<bins;b++){
 let e=rnd()*.06;for(const [p,st,len] of notes){if(col>=st&&col<st+len){const age=(col-st)/len;for(const h of [0,12,19,24]){if(b===p+h)e+=(h?0.42/(1+h/8):0.95)*(1-age*.7);}}}
 if(col<split){x.fillStyle='rgba(18,18,18,'+Math.min(1,e)+')';x.fillRect(col*bw,H-(b+1)*bh,bw+.5,bh+.5);}
}
x.fillStyle='${C.plum}';for(const [p,st,len] of notes){const s=Math.max(st,split);if(st+len>split)x.fillRect(s*bw,H-(p+1)*bh,(st+len-s)*bw-2,bh-1);}
x.fillStyle='${C.ink}';x.fillRect(split*bw-1,0,3,H);`;
add("lyra/cover.jpg",1600,1000,page(1600,1000,shell("Lyra","Illustration · not model output",`<canvas id="c" width="1488" height="740" style="position:absolute;inset:0"></canvas><span class="m" style="position:absolute;left:0;top:-4px;background:${C.paper};padding:2px 6px">CQT · 84 bins</span><span class="m" style="position:absolute;right:0;top:-4px;background:${C.paper};padding:2px 6px;color:${C.plum}">Piano roll · 88 keys</span>`,"<span>Piano audio to MIDI</span><span>CNN · BiLSTM · attention · PyTorch</span>"),lyraScript));
add("lyra/shot-01.png",1600,1000,page(1600,1000,shell("Lyra","Model",svg(flow([["CQT","84 bins"],["CNN","local patterns"],["BiLSTM","time context"],["Attention","",1],["88 keys","frame-level"]],{accent:C.plum,y:140})+
  `<text x="0" y="620" style="font:600 120px D;letter-spacing:0"><tspan style="fill:${C.plum}">F1 0.53</tspan><tspan dx="50">precision 0.67</tspan></text><text class="lab" x="0" y="690">validation · OMAPS · weighted loss, about 2% of labels positive</text>`),"<span>Trained on OMAPS</span><span>PyTorch · Librosa</span>")));

// Dithering Web: a pipeline diagram and a continuous-tone source. No dithered output (owner: no dither visuals).
const tone = (w,h) => `<div style="position:absolute;left:0;top:0;width:${w}px;height:${h}px;background:linear-gradient(115deg,${C.ink},#5b5b58 38%,#c9c6bd 72%,${C.paper})"></div>`;
add("dithering/cover.jpg",1600,1000,page(1600,1000,shell("Dithering Web","Illustration",tone(1488,300)+svg(flow([["Upload","your image"],["In the browser","client-side",1],["Pixel patterns","from continuous tone"]],{y:390,h:180})),"<span>Continuous tone to pixel patterns</span><span>Runs in the browser</span>")));
add("dithering/shot-01.png",1600,1000,page(1600,1000,shell("Dithering Web","Illustration",svg(flow([["Image","continuous tone"],["Algorithm","",1],["Patterns","pixels"]],{y:120,h:180})+`<text x="0" y="560" style="font:600 120px D;fill:${C.ink}">Runs in the browser</text>`),"<span>Upload an image</span><span>Code only · no public URL yet</span>")));

// Ozilly: similarity matrix and 18 recommendation slots (no real posters).
{
  const n=18,cell=36;let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;
  const m=Array.from({length:n*n},(_,i)=>{const a=i%n,b=Math.floor(i/n);return `<rect x="${a*cell}" y="${b*cell+40}" width="${cell-2}" height="${cell-2}" fill="${C.ink}" opacity="${a===b?1:(.08+r()*.55*(1-Math.abs(a-b)/n)).toFixed(2)}"/>`;}).join("");
  const posters=Array.from({length:18},(_,i)=>`<rect x="${740+(i%6)*124}" y="${40+Math.floor(i/6)*230}" width="108" height="200" fill="none" stroke="${C.ink}" stroke-width="2"/><text class="lab" x="${752+(i%6)*124}" y="${70+Math.floor(i/6)*230}">${String(i+1).padStart(2,"0")}</text>`).join("");
  add("ozilly/cover.jpg",1600,1000,page(1600,1000,shell("Ozilly","Illustration · poster slots, no posters",svg(`<text class="lab" x="0" y="24">COSINE SIMILARITY</text>${m}<text class="lab" x="740" y="24">18 RECOMMENDATIONS</text>${posters}`),"<span>Content-based movie recommender</span><span>Streamlit · TMDB posters in the app</span>")));
}

// PrimeTrade CLI, DevOS, OCR glasses.
add("primetrade/cover.jpg",1600,1000,page(1600,1000,shell("PrimeTrade.ai CLI","Illustration",svg(flow([["CLI","command line"],["Pydantic","validation"],["Orders","3 order types",1],["Testnet","Binance Futures"]],{accent:C.blue,y:180})+`<text x="0" y="640" style="font:600 110px D;fill:${C.blue}">Testnet only</text><text class="lab" x="0" y="700">layered services · pytest</text>`),"<span>Futures orders from the terminal</span><span>TODO(owner) confirm repo</span>")));
{
  const nodes=[["Task",240,200],["Task",520,420],["Note",160,560],["Note",700,180],["Focus session",900,520],["Task",1180,260],["Note",1300,600]];
  const edges=[[0,1],[0,3],[1,2],[1,4],[3,5],[4,5],[5,6],[4,6]];
  add("devos/cover.jpg",1600,1000,page(1600,1000,shell("DevOS","Illustration",svg(edges.map(([a,b])=>`<path d="M${nodes[a][1]} ${nodes[a][2]}L${nodes[b][1]} ${nodes[b][2]}" stroke="${C.ink}" stroke-width="2"/>`).join("")+
   nodes.map(([t,x,y])=>`<circle cx="${x}" cy="${y}" r="${t==="Task"?54:44}" fill="${t==="Task"?C.ink:t==="Note"?C.paper:C.blue}" stroke="${C.ink}" stroke-width="2"/><text class="lab" x="${x+64}" y="${y+7}">${t.toUpperCase()}</text>`).join("")+
   `<rect x="0" y="660" width="760" height="80" fill="${C.ink}"/><text x="22" y="710" style="font-size:24px;fill:${C.paper}">MATCH (n) RETURN n LIMIT 25</text>`),"<span>Tasks · notes · focus sessions</span><span>Express API · Neo4j · Cypher browser</span>")));
}
add("ocr-glasses/cover.jpg",1600,1000,page(1600,1000,shell("Multilingual OCR glasses","Illustration",`
 <div style="position:absolute;left:0;top:20px;width:820px;height:600px;background:#fff;border:2px solid ${C.ink};padding:70px 60px;font:600 84px/1.5 'Nirmala UI',B,sans-serif">
  <div><span style="outline:4px solid ${C.blue};outline-offset:6px">EXIT</span></div>
  <div><span style="outline:4px solid ${C.blue};outline-offset:6px">निकास</span></div>
  <div><span style="outline:4px solid ${C.blue};outline-offset:6px">പുറത്തേക്ക്</span></div>
  <span class="m" style="position:absolute;right:16px;bottom:12px">Camera frame</span></div>
 ${svg(`<g transform="translate(900 40)">${[["OpenCV","frame"],["PaddleOCR","15+ languages"],["FastText","language ID"],["Speech","text to speech"]].map(([a,b],i)=>`<rect class="box" x="0" y="${i*150}" width="588" height="112" ${i===1?`style="fill:${C.blue};stroke:${C.blue}"`:""}/><text class="big" x="22" y="${i*150+58}" ${i===1?`style="fill:${C.paper}"`:""}>${a}</text><text class="lab" x="22" y="${i*150+94}" ${i===1?`style="fill:${C.paper}"`:""}>${b}</text>${i<3?`<path d="M294 ${i*150+116}v28" stroke="${C.ink}" stroke-width="2" marker-end="url(#ar)"/>`:""}`).join("")}</g>`)}`,
 "<span>Reading aid for visually impaired users</span><span>Team project · TODO(owner) his part</span>")));

// Honors: a type card from the stated facts.
add("honors/01.jpg",1600,1000,page(1600,1000,`<div class="frame" style="justify-content:space-between"><div class="top m"><span>Honors</span><span>Temp · event photo TODO(owner)</span></div>
 <div><div class="d" style="font-size:330px;color:${C.blue};margin-bottom:40px">1st place</div><div class="d" style="font-size:110px">Hack Day Amaravati · team ACDC</div></div><div class="foot m"><span>MLH Hacktoberfest</span><span>Built Bliss in one day</span></div></div>`));

// Interests: flat palette plates with a numeral, captions stay TODO(owner).
for(let i=1;i<=5;i++){
  const bg=[C.blue,C.teal,C.plum,C.yellow,C.grey][i-1], fg=i===4?C.ink:C.paper;
  add(`interests/interest-0${i}/01.jpg`,1600,1000,page(1600,1000,`<div style="position:absolute;inset:0;background:${bg};color:${fg}"><div class="d" style="position:absolute;right:56px;bottom:10px;font-size:620px;opacity:.9">0${i}</div>
   <div class="m" style="position:absolute;left:56px;top:48px">Interest 0${i} · TODO(owner)</div></div>`));
}

// Portrait and avatar stand-ins: typographic, clearly TEMP.
add("me/portrait.jpg",1200,1500,page(1200,1500,`<div style="position:absolute;inset:0;background:#d8d4c9"></div><div class="d" style="position:absolute;left:40px;bottom:120px;font-size:300px;color:#12121222">Portrait</div>
 <div style="position:absolute;inset:56px;display:flex;flex-direction:column;justify-content:space-between"><span class="m" style="align-self:start">Portrait · TODO(owner)</span><span class="m" style="align-self:start">Window light, chest up, 2000px+</span></div>`));
add("me/avatar.png",512,512,page(512,512,`<div class="d" style="position:absolute;inset:0;display:grid;place-items:center;background:${C.ink};color:${C.paper};font-size:300px">YK</div>`));

const browser=await chromium.launch();
for(const j of jobs){
  const p=await browser.newPage({viewport:{width:j.w,height:j.h},deviceScaleFactor:1});
  await p.setContent(j.html,{waitUntil:"load"});await p.evaluate(()=>document.fonts.ready);
  const file=path.join(out,j.file);
  await p.screenshot({path:file,type:j.file.endsWith(".png")?"png":"jpeg",quality:j.file.endsWith(".png")?undefined:90});
  await p.close();console.log("wrote",j.file);
}
await browser.close();
