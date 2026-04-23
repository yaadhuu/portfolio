import { featuredProjects, Project } from "@/lib/projects";
import Link from "next/link";
import { notFound } from "next/navigation";

// Generate static params for all projects
export async function generateStaticParams() {
    return featuredProjects.map((project) => ({
        slug: project.id,
    }));
}

export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
    const params = await props.params;
    const project = featuredProjects.find((p) => p.id === params.slug);

    if (!project) return { title: "Project Not Found" };

    return {
        title: `${project.title} | Yeadhu Krishna`,
        description: project.blurb,
        openGraph: {
            title: project.title,
            description: project.blurb,
            type: "article",
        }
    };
}

export default async function ProjectPage(props: { params: Promise<{ slug: string }> }) {
    const params = await props.params;
    const project = featuredProjects.find((p) => p.id === params.slug);

    if (!project) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-[#121212] text-[#ededed] selection:bg-white/20">
            {/* Header */}
            <nav className="fixed top-0 left-0 right-0 z-50 p-6 md:p-10 flex justify-between items-center mix-blend-difference">
                <Link
                    href="/"
                    className="text-sm font-bold uppercase tracking-widest border-b border-white/30 hover:border-white transition-colors"
                >
                    ← Back to Work
                </Link>
                <div className="text-xs font-mono opacity-50">
                    Case Study 0{featuredProjects.findIndex(p => p.id === project.id) + 1}
                </div>
            </nav>

            {/* Hero Section */}
            <header className="relative pt-40 pb-20 px-6 md:px-20 max-w-7xl mx-auto">
                <div className="mb-8">
                    <h1 className="text-5xl md:text-8xl font-bold tracking-tighter mb-4">
                        {project.title}
                    </h1>
                    <p className="text-xl md:text-3xl text-white/60 font-light">
                        {project.subtitle}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-white/10 pt-8 mt-12">
                    <div>
                        <h3 className="text-xs font-bold uppercase tracking-widest text-white/50 mb-2">Role</h3>
                        <p className="text-lg">{project.role}</p>
                    </div>
                    <div>
                        <h3 className="text-xs font-bold uppercase tracking-widest text-white/50 mb-2">Timeline</h3>
                        <p className="text-lg">{project.timeline}</p>
                    </div>
                    <div>
                        <h3 className="text-xs font-bold uppercase tracking-widest text-white/50 mb-2">Tech Stack</h3>
                        <div className="flex flex-wrap gap-2">
                            {project.techStack?.map((tech) => (
                                <span key={tech} className="px-2 py-1 bg-white/5 rounded text-xs border border-white/5">
                                    {tech}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
            </header>

            {/* Content Sections */}
            <article className="px-6 md:px-20 max-w-5xl mx-auto pb-40 space-y-32">

                {/* 1. Brief / Overview */}
                <section>
                    <p className="text-2xl md:text-4xl font-light leading-snug">
                        {project.description}
                    </p>
                </section>

                {/* 2. Challenge & Solution Grid */}
                <section className="grid grid-cols-1 md:grid-cols-2 gap-16">
                    <div>
                        <h2 className="text-sm font-bold uppercase tracking-widest text-white/50 mb-6">The Challenge</h2>
                        <p className="text-lg text-white/80 leading-relaxed">
                            {project.problem}
                        </p>
                    </div>
                    <div>
                        <h2 className="text-sm font-bold uppercase tracking-widest text-white/50 mb-6">The Solution</h2>
                        <p className="text-lg text-white/80 leading-relaxed">
                            {project.solution}
                        </p>
                    </div>
                </section>

                {/* 3. Engineering Deep Dive */}
                <section className="border-t border-white/10 pt-20">
                    <h2 className="text-3xl md:text-5xl font-bold mb-10">Engineering Breakdown</h2>
                    <div className="prose prose-invert max-w-none">
                        <p className="text-xl text-white/80 mb-8">
                            {project.challenges}
                        </p>
                        {/* Placeholder for code block or visual */}
                        <div className="w-full aspect-video bg-white/5 rounded-lg border border-white/10 flex items-center justify-center text-white/20">
                            Engineering Diagram / Code Snippet Placeholder
                        </div>
                    </div>
                </section>

                {/* 4. Impact / Conclusion */}
                <section>
                    <h2 className="text-sm font-bold uppercase tracking-widest text-white/50 mb-6">Outcome</h2>
                    <div className="bg-white/5 p-8 rounded-2xl border border-white/10">
                        <p className="text-2xl font-medium">
                            {project.outcome}
                        </p>
                    </div>
                </section>

            </article>

            {/* Next Project Footer */}
            <footer className="border-t border-white/10 py-20 text-center">
                <Link href="/" className="inline-block text-lg border-b border-white/30 hover:border-white pb-1 transition-colors">
                    Back to Home
                </Link>
            </footer>
        </main>
    );
}
