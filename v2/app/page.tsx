import Hero from "@/components/hero/Hero";
import About from "@/components/About";
import Featured from "@/components/home/Featured";
import Doors from "@/components/home/Doors";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Featured />
      <Doors />
    </main>
  );
}
