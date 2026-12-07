import Hero from "@/components/home/Hero";
import Horizon from "@/components/home/Horizon";
import Exhibition from "@/components/home/Exhibition";
import Play from "@/components/home/Play";
import About from "@/components/home/About";
import Coding from "@/components/home/Coding";
import Contact from "@/components/home/Contact";

// Section order: BLUEPRINT §5. Each section lives in components/home and reads lib/ data.
export default function Home() {
  return (
    <main>
      <Hero />
      <Horizon />
      <Exhibition />
      <Play />
      <About />
      <Coding />
      <Contact />
    </main>
  );
}
