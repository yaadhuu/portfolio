import ScrollyCanvas from "@/components/canvas/ScrollyCanvas";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Stack from "@/components/sections/Stack";
import Projects from "@/components/sections/Projects";
import Certifications from "@/components/sections/Certifications";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-blue-500/20 selection:text-white relative overflow-x-hidden">
      {/* Hero Scroll Sequence */}
      <ScrollyCanvas />

      {/* Content — starts after sticky release at 500vh */}
      <div className="relative z-20 bg-[#0a0a0a]">
        <About />
        <Experience />
        <Stack />
        <Projects />
        <Certifications />
        <Contact />
        <Footer />
      </div>
    </main>
  );
}
