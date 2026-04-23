import ScrollyCanvas from "@/components/canvas/ScrollyCanvas";
import Overlay from "@/components/overlay/Overlay";
import Projects from "@/components/sections/Projects";
import Noise from "@/components/ui/Noise";

export default function Home() {
  return (
    <main className="relative bg-black min-h-screen selection:bg-white selection:text-black">
      <Noise />
      
      {/* Scroll 0-500vh */}
      <div className="relative">
        <ScrollyCanvas />
        <Overlay />
      </div>
      
      {/* Main Content after canvas */}
      <div className="relative z-20 bg-black pt-32 pb-48">
        <Projects />
      </div>
    </main>
  );
}
