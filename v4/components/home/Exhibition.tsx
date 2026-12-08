"use client";

import { Fragment, useState, ViewTransition } from "react";
import Link from "next/link";
import { projects } from "@/lib/projects";
import ProjectArt from "@/components/art/ProjectArt";

export default function Exhibition() {
  const [selected, setSelected] = useState(projects[0].slug);

  return (
    <section id="work" data-theme="#f6f6f3 #111111 #c2410c" className="exhibit" aria-labelledby="work-title">
      <div className="work-inner">
        <h2 id="work-title">Selected work</h2>
        <div className="work-index">
          {projects.map((project, index) => {
            const active = selected === project.slug;
            return (
              <Fragment key={project.slug}>
                <button type="button" className="work-choice" aria-pressed={active}
                  style={{ gridRow: index + 1 }} onClick={() => setSelected(project.slug)}>
                  <span className="work-choice-name">{project.title}</span>
                  <span className="work-kind">{project.kind}</span>
                  <span className="work-indicator" aria-hidden="true">→</span>
                </button>
                {active && (
                  <article className="work-preview" aria-label={project.title + " project preview"}>
                    <Link className="work-cover" href={`/work/${project.slug}`} aria-label={`Read the ${project.title} case study`}>
                      <ViewTransition name={`cover-${project.slug}`} share="morph" default="none">
                        <div className="work-art"><ProjectArt slug={project.slug} /></div>
                      </ViewTransition>
                    </Link>
                    <div className="work-details">
                      <div>
                        <h3>{project.tagline}</h3>
                        <p>{project.role === "Solo" ? "Independent project" : project.role}</p>
                      </div>
                      <div className="work-result"><strong>{project.metric.value}</strong><span>{project.metric.label}</span></div>
                    </div>
                    <div className="work-links">
                      <span>{project.stack.slice(0, 3).join(" · ")}</span>
                      <Link href={`/work/${project.slug}`}>Read case study <span aria-hidden="true">↗</span></Link>
                    </div>
                  </article>
                )}
              </Fragment>
            );
          })}
        </div>
      </div>
    </section>
  );
}
