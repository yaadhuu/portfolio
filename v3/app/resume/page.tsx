import type {Metadata} from "next";
import {HomeShell} from "@/components/home/shell";
import {PrintButton} from "@/components/home/print-button";
import {person, links, sofar, skills, certifications} from "@/lib/home-content";
import {projects} from "@/lib/work";
import "@/components/proof/design.css";
import "../home.css";
import "../pages.css";

export const metadata: Metadata = {title: "Resume · Yadhu Krishna", description: person.line};

// HTML resume from the content bible. No phone number. No PDF until the owner approves one.
export default function Resume() {
  const roles = sofar.slice(1, 5); // both internships, GSSoC and Null Chapter; education and the honour have their own sections
  const pick = new Set(["GitHub", "LinkedIn", "LeetCode"]);
  return <HomeShell scene="page" chapterList={["Resume"]}>
    <article className="pg rs" aria-labelledby="rs-title" data-chapter="0">
      <header className="pg-head rs-head">
        <small className="pg-index">Resume</small>
        <h1 id="rs-title" data-rise>Yeadhu Krishna P</h1>
        <p className="rs-line">{person.line}</p>
        <p className="pg-links"><a href={`mailto:${person.email}`}>{person.email}</a>
          {links.filter(([l]) => pick.has(l)).map(([l, h]) => <a key={h} href={h} target="_blank" rel="noopener noreferrer">{l} ↗</a>)}</p>
        <PrintButton/>
      </header>

      <section className="pg-sec" aria-labelledby="rs-edu"><h2 id="rs-edu">Education</h2>
        <ol className="pg-rows">
          <li><small>2023–2027</small><p>B.Tech Computer Science and Engineering, VIT-AP University. CGPA 8.45 out of 10.</p></li>
          <li><small>2020–2022</small><p>Class XII (CBSE), Kendriya Vidyalaya. 89%.</p></li>
        </ol></section>

      <section className="pg-sec" aria-labelledby="rs-exp"><h2 id="rs-exp">Experience</h2>
        <ol className="pg-rows">{roles.map(([when, what]) => <li key={when}><small>{when}</small><p>{what}</p></li>)}</ol></section>

      <section className="pg-sec" aria-labelledby="rs-proj"><h2 id="rs-proj">Projects</h2>
        <ol className="pg-rows">{projects.map(p => <li key={p.slug}><small>{p.title}</small>
          <p>{p.line} {p.stats.length > 0 && <span className="rs-facts">{p.stats.map(([v, l]) => `${v} ${l}`).join(" · ")}.</span>}</p></li>)}</ol></section>

      <section className="pg-sec" aria-labelledby="rs-honors"><h2 id="rs-honors">Honours</h2>
        <ol className="pg-rows"><li><small>Hack Day</small><p>1st place with team ACDC, MLH Hacktoberfest Hack Day Amaravati, with Bliss.</p></li></ol></section>

      <section className="pg-sec" aria-labelledby="rs-skills"><h2 id="rs-skills">Skills</h2>
        <table className="pg-table"><tbody>{skills.map(([g, items]) => <tr key={g}><th scope="row">{g}</th><td>{items}</td></tr>)}</tbody></table></section>

      <section className="pg-sec" aria-labelledby="rs-certs"><h2 id="rs-certs">Certifications</h2>
        <ul className="pg-rows">{certifications.map(c => <li key={c}><p>{c}</p></li>)}</ul></section>
    </article>
  </HomeShell>;
}
