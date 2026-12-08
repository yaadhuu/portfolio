import Hero from "@/components/home/Hero";
import Horizon from "@/components/home/Horizon";
import Exhibition from "@/components/home/Exhibition";
import Quote from "@/components/home/Quote";
import Archive from "@/components/home/Archive";
import Coding from "@/components/home/Coding";
import About from "@/components/home/About";
import Certifications from "@/components/home/Certifications";
import Contact from "@/components/home/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <Exhibition />
      <Horizon />
      <Archive />
      <Coding />
      <Quote />
      <About />
      <Certifications />
      <Contact />
    </main>
  );
}
