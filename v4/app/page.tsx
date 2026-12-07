import Hero from "@/components/home/Hero";
import Horizon from "@/components/home/Horizon";
import Capabilities from "@/components/home/Capabilities";
import Exhibition from "@/components/home/Exhibition";
import Quote from "@/components/home/Quote";
import Archive from "@/components/home/Archive";
import Play from "@/components/home/Play";
import Coding from "@/components/home/Coding";
import About from "@/components/home/About";
import Certifications from "@/components/home/Certifications";
import Contact from "@/components/home/Contact";

// Order: who, how I work, what I bring, proof (work, more work), craft, practice, record, credentials, contact.
export default function Home() {
  return (
    <main>
      <Hero />
      <Horizon />
      <Capabilities />
      <Exhibition />
      <Quote />
      <Archive />
      <Play />
      <Coding />
      <About />
      <Certifications />
      <Contact />
    </main>
  );
}
