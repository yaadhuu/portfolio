import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { studioProjects } from "@/lib/studio-projects";
import ProjectArt from "@/components/studio/ProjectArt";
export function generateStaticParams(){return studioProjects.map(p=>({id:p.id}));}
export async function generateMetadata({params}:{params:Promise<{id:string}>}) {const {id}=await params;const p=studioProjects.find(p=>p.id===id);return {title:p?`${p.name} — Yeadhu Krishna`:"Project not found",description:p?.description};}
export default async function ProjectPage({params}:{params:Promise<{id:string}>}){
 const {id}=await params;const project=studioProjects.find(p=>p.id===id);if(!project)notFound();
 const next=studioProjects[(studioProjects.indexOf(project)+1)%studioProjects.length];
 return <main className="case-page wrap"><nav className="case-nav" aria-label="Project navigation"><Link href="/#work" className="inline-flex items-center gap-2"><ArrowLeft size={16}/>All work</Link><Link href="/#contact">Let’s talk ↗</Link></nav><header className="case-header"><span className="section-kicker">{project.category}</span><h1>{project.name}</h1><p>{project.tagline}</p></header><ProjectArt kind={project.kind}/><p className="case-caption">{project.note}</p><div className="case-content"><div><section><h2>{project.question}</h2><p>{project.description}</p></section><section><h2>The approach</h2><p>{project.approach}</p></section><section><h2>Inside the project</h2><ul>{project.details.map(d=><li key={d}>{d}</li>)}</ul></section></div><aside><span className="section-kicker">Tools & techniques</span><div className="case-stack">{project.stack.map(s=><span key={s}>{s}</span>)}</div><a href={project.repo} className="primary-button" target="_blank" rel="noreferrer">Explore the source<ArrowUpRight size={16}/></a><p style={{fontSize:12,marginTop:22}}>Explore the implementation, setup instructions, and project documentation on GitHub.</p></aside></div><Link href={`/projects/${next.id}`} className="case-next"><span>Next project: {next.name}</span><ArrowUpRight/></Link></main>;
}
