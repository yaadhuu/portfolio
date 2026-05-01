import ScrollyCanvas from "@/components/canvas/ScrollyCanvas";
import Overlay from "@/components/overlay/Overlay";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Stack from "@/components/sections/Stack";
import Footer from "@/components/sections/Footer";
import Noise from "@/components/ui/Noise";

export default function Home() {
  return (
    <main className="relative bg-black min-h-screen overflow-x-hidden selection:bg-white selection:text-black">
      <Noise />
      
      <div className="relative">
        <ScrollyCanvas />
        <Overlay />
      </div>
      
      <div className="relative z-20 bg-black pt-32 pb-24">
        <Projects />
        <Experience />
        <Stack />
        <Footer />
      </div>
    </main>
  );
}
