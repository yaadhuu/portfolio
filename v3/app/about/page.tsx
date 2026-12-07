import type {Metadata} from "next";
import {mediaSlot} from "@/lib/lab-media";
import {Photo} from "@/components/lab/photo";
import {HomeShell} from "@/components/home/shell";
import {person, links, sofar, skills, certifications, leetcode} from "@/lib/home-content";
import "@/components/proof/design.css";
import "../home.css";
import "../pages.css";

export const metadata: Metadata = {title: "About · Yadhu Krishna", description: person.line};

export default function About() {
  const portrait = mediaSlot("me/portrait.jpg");
  const pick = new Set(["GitHub", "LinkedIn", "LeetCode"]);
  return <HomeShell scene="page" chapterList={["About"]}>
    <article className="pg" aria-labelledby="about-title" data-chapter="0">
      <header className="pg-head"><small className="pg-index">About</small><h1 id="about-title" data-rise>Yadhu Krishna</h1></header>
      <div className="ab-top">
        <figure className="ab-portrait"><Photo asset={portrait} alt="Portrait slot, temporary stand-in"/></figure>
        <div className="ab-note">
          <p data-scrub>{person.line} {person.statement} B.Tech in Computer Science and Engineering at VIT-AP University, 2023–2027. From Calicut (Kozhikode), Kerala.</p>
          <p className="pg-todo">TODO(owner): a short note in your own words.</p>
          <p className="pg-links">{links.filter(([l]) => pick.has(l)).map(([l, h]) => <a key={h} href={h} target="_blank" rel="noopener noreferrer">{l} ↗</a>)}</p>
        </div>
      </div>

      <section className="pg-sec" aria-labelledby="ab-interests"><h2 id="ab-interests">Interests</h2>
        <p className="pg-todo">TODO(owner): three to five interests, one line each.</p></section>

      <section className="pg-sec" aria-labelledby="ab-exp"><h2 id="ab-exp">Experience</h2>
        <ol className="pg-rows">{sofar.map(([when, what]) => <li key={when}><small>{when}</small><p>{what}</p></li>)}</ol></section>

      <section className="pg-sec" aria-labelledby="ab-skills"><h2 id="ab-skills">Skills</h2>
        <table className="pg-table"><tbody>{skills.map(([g, items]) => <tr key={g}><th scope="row">{g}</th><td>{items}</td></tr>)}</tbody></table></section>

      <section className="pg-sec" aria-labelledby="ab-certs"><h2 id="ab-certs">Certifications</h2>
        <ul className="pg-rows">{certifications.map(c => <li key={c}><p>{c}</p></li>)}</ul></section>

      <section className="pg-sec" aria-labelledby="ab-lc"><h2 id="ab-lc">LeetCode</h2>
        <ul className="pg-rows">{leetcode.stats.map(([v, l]) => <li key={l}><small>{v}</small><p>{l}</p></li>)}</ul>
        <p className="pg-meta">Snapshot taken {leetcode.date}.</p></section>
    </article>
  </HomeShell>;
}
