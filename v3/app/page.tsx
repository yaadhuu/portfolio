import {mediaSlot} from "@/lib/lab-media";
import Link from "next/link";
import {Photo} from "@/components/lab/photo";
import {HomeShell} from "@/components/home/shell";
import {Contact} from "@/components/home/contact";
import {BlissChapter, TrueFloodChapter, FedSentryChapter, StudyMindChapter, LyraChapter, DitheringChapter} from "@/components/home/chapters";
import {MoreWork, SoFar} from "@/components/home/more";
import {person, links} from "@/lib/home-content";
import {siteUrl} from "@/lib/site";
import {projects} from "@/lib/work";
import "@/components/proof/design.css";
import "./home.css";

// Runs before paint: the opening plays once per session, never under reduced motion.
const opening = `try{var d=document.documentElement;if(!sessionStorage.getItem("yk-seen")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){d.dataset.opening="";sessionStorage.setItem("yk-seen","1");setTimeout(function(){delete d.dataset.opening},2500)}}catch(e){}`;

// Structured data for search: only facts already on the page.
const personLd = JSON.stringify({"@context": "https://schema.org", "@type": "Person", name: person.name, url: siteUrl, description: person.line,
  alumniOf: {"@type": "CollegeOrUniversity", name: "VIT-AP University"}, sameAs: links.map(([, h]) => h)}).replace(/</g, "\\u003c");

const letters = (word: string, extra?: (ch: string, i: number) => string) =>
  Array.from(word, (ch, i) => <span key={i} className={"ch " + (extra?.(ch, i) ?? "")}>{ch}</span>);

export default function Home() {
  const portrait = mediaSlot("me/portrait.jpg");
  const interests = [1, 2, 3, 4, 5].map(n => mediaSlot(`interests/interest-0${n}/01.jpg`));
  return <HomeShell>
    <script dangerouslySetInnerHTML={{__html: opening}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: personLd}}/>
    <section className="hero" id="intro" data-chapter="0">
      <div className="grid-lines" aria-hidden="true">{Array.from({length: 13}, (_, i) => <i key={i}/>)}</div>
      <div className="hero-stage">
        <div className="hero-photo gpu" data-gpu="frame" data-colour="1"><Photo asset={portrait} priority alt="Portrait slot, temporary stand-in"/></div>
        <h1 className="hero-name" aria-label={person.name}>
          <span className="n1" aria-hidden="true">{letters("YEADHU", (_, i) => i === 1 ? "ch-e" : "")}</span>
          <span className="n2" aria-hidden="true">{letters("KRISHNA")}</span>
        </h1>
        <div className="hero-scrim" aria-hidden="true"/>
        <p className="hero-statement">{person.statement}</p>
      </div>
      <div className="hero-foot">
        <div className="hero-lede"><p>{person.line}</p><small>{person.facts}</small></div>
        <div className="hero-side fade-in">
          <p className="hero-index"><a href="#work">03 / Work</a>{projects.map(p => <span key={p.slug}> · <Link href={`/work/${p.slug}`}>{p.title}</Link></span>)}</p>
          <span className="hero-tag">{person.tagline}</span>
          <span className="hero-cue" aria-hidden="true">Scroll<i/></span>
        </div>
      </div>
    </section>
    <p className="statement-band">{person.statement}</p>

    <section className="interests" id="interests" data-chapter="1" aria-labelledby="interests-title">
      <header className="interests-head"><small>02 / Interests</small><h2 id="interests-title" data-rise>What I&apos;m into</h2></header>
      <div className="interests-window">
        <div className="interests-under" aria-hidden="true">What I&apos;m into</div>
        <ol className="interests-track">
          {interests.map((a, i) => <li key={a.slot}><figure>
            <div className="interest-frame gpu" data-gpu="frame" data-colour="1" data-pixel="1"><Photo asset={a} alt={`Interest 0${i + 1}, temporary neutral image`}/></div>
            <figcaption><small>Interest 0{i + 1} / 05</small><span>TODO(owner): one line in your words.</span></figcaption>
          </figure></li>)}
        </ol>
      </div>
    </section>

    <section className="work" id="work" data-chapter="2" aria-labelledby="work-title">
      <div className="work-panel">
        <div className="slats" aria-hidden="true">{Array.from({length: 10}, (_, i) => <i key={i}/>)}</div>
        <div className="work-panel-copy"><small>03 / Work</small><h2 id="work-title">Selected work</h2><small>06 projects</small></div>
      </div>
      <BlissChapter n={3}/>
    </section>
    <TrueFloodChapter n={4}/>
    <FedSentryChapter n={5}/>
    <StudyMindChapter n={6}/>
    <LyraChapter n={7}/>
    <DitheringChapter n={8}/>
    <MoreWork n={9}/>
    <SoFar n={10}/>
    <Contact/>
  </HomeShell>;
}
