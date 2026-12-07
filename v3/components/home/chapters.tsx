import {ViewTransition} from "react";
import Image from "next/image";
import Link from "next/link";
import {mediaSlot} from "@/lib/lab-media";
import {projects, type Project} from "@/lib/work";
import {riverSeries} from "@/lib/home-content";
import {Counter} from "./counter";
import {BLISS_QUERY, blissMatches} from "./stages";

// Scenes 4 to 9: every chapter shares one skeleton (index, title, line, stage, facts). Entry and stage differ.
type Entry = "resolve" | "water" | "slice" | "line" | "scan" | "iris";
const entries: Record<string, Entry> = {bliss: "resolve", trueflood: "water", fedsentry: "slice", studymind: "line", lyra: "scan", dithering: "iris"};
const layer: Partial<Record<Entry, React.ReactNode>> = {
  water: <div className="ch-water" aria-hidden="true"/>,
  slice: <div className="ch-slice" aria-hidden="true"><i/><i/></div>,
  line: <i className="ch-rule" aria-hidden="true"/>,
  scan: <i className="ch-scan" aria-hidden="true"/>,
};

function Chapter({p, n, children}: {p: Project; n: number; children: React.ReactNode}) {
  const i = projects.indexOf(p) + 1, entry = entries[p.slug], team = p.team.startsWith("TODO") ? "" : p.team;
  return <article className={`chapter ch-${p.slug}`} id={p.slug} data-chapter={n} data-entry={entry} data-stage={p.slug}
    style={{"--ink-c": p.ink, "--ink-t": p.inkText} as React.CSSProperties} aria-labelledby={`${p.slug}-title`}>
    {layer[entry]}
    <div className="ch-body">
      <header className="ch-head">
        <small className="ch-index">03.{i} / {p.title}</small>
        <ViewTransition name={`title-${p.slug}`} share="morph" default="none"><h3 id={`${p.slug}-title`} className="ch-title">{p.title}</h3></ViewTransition>
        <div className="ch-sub"><small className="ch-meta">{p.stack.slice(0, 7).join(" · ")}</small><p className="ch-sentence">{p.line}</p></div>
      </header>
      <ViewTransition name={`cover-${p.slug}`} share="morph" default="none">{children}</ViewTransition>
      <footer className="ch-facts is-counted">
        {p.stats.length > 0
          ? <dl>{p.stats.slice(0, 3).map(([v, l]) => <div key={l}><dt><Counter value={v}/></dt><dd>{l}</dd></div>)}</dl>
          : <p className="ch-statnote">{p.statNote ?? ""}</p>}
        <div className="ch-note">
          {team && <p>{team}</p>}
          {p.limits.map(l => <p key={l} className="ch-limit">Limit: {l}</p>)}
          <p className="ch-links"><Link href={`/work/${p.slug}`}>Case study →</Link>
            {p.links.map(([l, h]) => <a key={h} href={h} target="_blank" rel="noopener noreferrer">{l} ↗</a>)}</p>
        </div>
      </footer>
    </div>
  </article>;
}

const P = (slug: string) => projects.find(p => p.slug === slug)!;

export function BlissChapter({n}: {n: number}) {
  const thumbs = Array.from({length: 48}, (_, i) => mediaSlot(`bliss/thumb-${String(i + 1).padStart(2, "0")}.jpg`));
  const hits = new Set(blissMatches(BLISS_QUERY, thumbs.length));
  return <Chapter p={P("bliss")} n={n}>
    <figure className="ch-stage bl-stage is-searching" data-verb="TYPE">
      <div className="bl-field" aria-hidden="true">
        {thumbs.map((a, i) => <span key={a.slot} className={"bl-thumb" + (hits.has(i) ? " is-match" : "")}
          style={{"--x": i % 12, "--y": Math.floor(i / 12), "--j": ((i * 37) % 11) / 10 - 0.5} as React.CSSProperties}>
          <Image src={a.src} alt="" fill sizes="(max-width:700px) 18vw, 8vw"/></span>)}
      </div>
      <label className="bl-search"><small>Search in plain words</small><input type="search" className="bl-input" defaultValue={BLISS_QUERY} autoComplete="off"/></label>
      <small className="ch-label">Illustration of the idea · matches here are simulated · <a href="https://bliss-cmmx.onrender.com/" target="_blank" rel="noopener noreferrer">Try the live demo ↗</a></small>
    </figure>
  </Chapter>;
}

export function TrueFloodChapter({n}: {n: number}) {
  const chart = riverSeries();
  return <Chapter p={P("trueflood")} n={n}>
    <figure className="ch-stage tf-stage is-fired" data-verb="TRY">
      <svg viewBox={`0 0 ${chart.width} ${chart.height}`} preserveAspectRatio="none" role="img" aria-label="Illustration: a river level rises past the alert threshold and the alert rule fires">
        <defs><clipPath id="tf-drawn"><rect className="tf-clip" width={chart.width} height={chart.height}/></clipPath>
          <clipPath id="tf-over"><rect x={chart.cross} width={chart.width - chart.cross} height={chart.height}/></clipPath></defs>
        <g clipPath="url(#tf-drawn)">
          <path className="tf-area" d={chart.area}/>
          <path className="tf-line" d={chart.line}/>
          <path className="tf-line tf-red" d={chart.line} clipPath="url(#tf-over)"/>
        </g>
        <line className="tf-threshold" x1="0" x2={chart.width} y1={chart.thresholdY} y2={chart.thresholdY}/>
      </svg>
      <small className="tf-axis tf-axis-y">River level</small>
      <small className="tf-axis tf-threshold-label" style={{top: `calc(2.4rem + (100% - 4.4rem) * ${(chart.thresholdY / chart.height).toFixed(3)})`}}>Alert threshold</small>
      <small className="tf-axis tf-axis-x">Time →</small>
      <small className="ch-label">Illustration · shape only, not gauge data</small>
      <div className="tf-alert" role="status"><b className="tf-stamp">Alert · rule fired</b><span className="tf-reason">Reason: the level crossed the alert threshold. The rule fires; the model only advises.</span></div>
      <label className="tf-try"><small>Try it: river level</small><input type="range" min="0" max="100" defaultValue="100" className="tf-range" data-cross={Math.round(chart.cross / chart.width * 100)}/></label>
    </figure>
  </Chapter>;
}

export function FedSentryChapter({n}: {n: number}) {
  const clients = [0, 1, 2, 3, 4].map(i => ({x: 230, y: 60 + i * 95}));
  return <Chapter p={P("fedsentry")} n={n}>
    <figure className="ch-stage fs-stage" data-verb="TRY">
      <svg viewBox="0 0 1000 500" className="is-poisoned" role="img" aria-label="Illustration: five clients send model updates to an aggregator; a poisoned update from client 3 is flagged and left out">
        {clients.map((c, i) => <g key={i} className={"fs-client" + (i === 2 ? " fs-three" : "")}>
          <rect x="20" y={c.y - 30} width="190" height="60"/><text x="40" y={c.y + 6}>Client {i + 1}</text>
          <line x1={c.x} y1={c.y} x2="700" y2="250"/></g>)}
        <rect className="fs-agg" x="700" y="170" width="280" height="160"/>
        <text className="fs-agg-t" x="724" y="214">Aggregator</text>
        <text className="fs-agg-s" x="724" y="244">robust aggregation</text>
        <path className="fs-model" d="M724 300 L780 292 L836 296 L892 288 L956 290"/>
        <text className="fs-agg-s" x="724" y="322">global model</text>
        {clients.map((c, i) => <circle key={i} className={"fs-dot" + (i === 2 ? " is-bad" : "")} r="11" cx={c.x} cy={c.y} data-x={c.x} data-y={c.y} style={{opacity: 0}}/>)}
      </svg>
      <div className="fs-ui"><button type="button" className="fs-poison" aria-pressed="true">Poison client 3</button>
        <p className="fs-status" role="status">Round 3 of 3. Client 3&apos;s update was flagged and left out; the global model stays steady.</p></div>
      <small className="ch-label">Illustration · no figures until the final run is confirmed</small>
    </figure>
  </Chapter>;
}

const SM_ANSWER = "Vector search and BM25, merged with reciprocal rank fusion. The top 3 chunks go to the model.";
export function StudyMindChapter({n}: {n: number}) {
  const bars = (k: number, from: number) => Array.from({length: k}, (_, i) => <i key={i} style={{width: `${62 + ((i + from) * 23) % 36}%`}}/>);
  return <Chapter p={P("studymind")} n={n}>
    <figure className="ch-stage sm-stage">
      <div className="sm-chat">
        <small>Question</small><p className="sm-q">How does StudyMind find the passages it answers from?</p>
        <small>Answer</small>
        <p className="sm-a"><span className="sr-only">{SM_ANSWER} Source: page 3.</span><span className="sm-typed" data-full={SM_ANSWER} aria-hidden="true">{SM_ANSWER}</span> <b className="sm-cite" aria-hidden="true">p. 3</b></p>
      </div>
      <div className="sm-page" aria-hidden="true">
        <small>Example PDF · p. 3</small>
        <div className="sm-bars">{bars(6, 0)}</div>
        <p className="sm-src"><mark>Retrieval is hybrid: vector search and BM25, merged with reciprocal rank fusion.</mark></p>
        <div className="sm-bars">{bars(9, 6)}</div>
      </div>
      <svg className="sm-thread" aria-hidden="true"><path/></svg>
      <small className="ch-label">Scripted demo · not model output</small>
    </figure>
  </Chapter>;
}

export function LyraChapter({n}: {n: number}) {
  return <Chapter p={P("lyra")} n={n}>
    <figure className="ch-stage ly-stage">
      <canvas role="img" aria-label="Illustration: a spectrogram turns into piano-roll notes, column by column"/>
      <small className="ly-axis ly-l">Constant-Q · 84 bins</small><small className="ly-axis ly-r">Piano roll · 88 keys</small>
      <small className="ch-label">Illustration, not model output</small>
    </figure>
  </Chapter>;
}

export function DitheringChapter({n}: {n: number}) {
  const cover = mediaSlot("dithering/cover.jpg");
  return <Chapter p={P("dithering")} n={n}>
    <figure className="ch-stage dw-stage">
      <div className="dw-cover"><Image src={cover.src} alt="Dithering Web: upload, process in the browser, pixel patterns (temporary diagram)" fill sizes="(max-width:700px) 100vw, 80vw"/></div>
      <small className="ch-label">Illustration · code only, no public demo yet</small>
    </figure>
  </Chapter>;
}
