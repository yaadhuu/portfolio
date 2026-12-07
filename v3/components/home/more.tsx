import Image from "next/image";
import {mediaSlot} from "@/lib/lab-media";
import {more} from "@/lib/work";
import {sofar, leetcode, certifications} from "@/lib/home-content";
import {RollLabel} from "./shell";
import {Counter} from "./counter";

// Scene 10: a large-type list; on desktop the row's image follows the pointer (R9). Phone shows it inline.
export function MoreWork({n}: {n: number}) {
  return <section className="more" id="more" data-chapter={n} aria-labelledby="more-title">
    <header className="more-head"><small>04 / More work</small><h2 id="more-title" data-rise>More work</h2></header>
    <ul className="more-list">
      {more.map(m => {
        const cover = mediaSlot(`${m.slug}/cover.jpg`);
        return <li key={m.slug} className="more-row" data-verb={m.links.length ? "OPEN" : undefined}>
          <i className="more-rule" aria-hidden="true"/>
          <div className="more-thumb"><Image src={cover.src} alt={`${m.title}: temporary illustration`} fill sizes="(max-width:700px) 40vw, 30vw"/></div>
          <h3 className="more-name"><span className="sr-only">{m.title}</span><RollLabel word={m.title}/></h3>
          <div className="more-info">
            <p>{m.line}</p>
            <small>{m.stack.join(" · ")}</small>
            {m.note && <p className="more-note">{m.note}</p>}
            {m.links.length > 0 && <p className="more-links">{m.links.map(([l, h]) => <a key={h} href={h} target="_blank" rel="noopener noreferrer">{l} ↗</a>)}</p>}
          </div>
        </li>;
      })}
    </ul>
    <div className="more-trail" aria-hidden="true"/>
  </section>;
}

// Scene 11: a ledger, not a timeline graphic. Each statement lights up word by word (R8).
export function SoFar({n}: {n: number}) {
  return <section className="sofar" id="so-far" data-chapter={n} aria-labelledby="sofar-title">
    <header className="more-head"><small>05 / So far</small><h2 id="sofar-title" data-rise>So far</h2></header>
    <ol className="ledger">
      {sofar.map(([when, what]) => <li key={when}><small>{when}</small><p data-scrub>{what}</p></li>)}
    </ol>
    <footer className="ch-facts sofar-facts is-counted">
      <dl>{leetcode.stats.map(([v, l]) => <div key={l}><dt><Counter value={v}/></dt><dd>{l}</dd></div>)}</dl>
      <div className="ch-note"><p className="ch-limit">LeetCode snapshot taken {leetcode.date}.</p>
        <p className="ch-links"><a href="https://leetcode.com/u/yaadhuu/" target="_blank" rel="noopener noreferrer">LeetCode ↗</a></p></div>
    </footer>
    <div className="certs">
      <h3>Certifications</h3>
      <ul>{certifications.map(c => <li key={c}>{c}</li>)}</ul>
      <small>TODO(owner): verification links</small>
    </div>
  </section>;
}
