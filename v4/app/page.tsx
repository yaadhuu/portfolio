import Hero from "@/components/home/Hero";
import Horizon from "@/components/home/Horizon";
import Exhibition from "@/components/home/Exhibition";
import Quote from "@/components/home/Quote";
import Archive from "@/components/home/Archive";
import Play from "@/components/home/Play";
import Coding from "@/components/home/Coding";
import About from "@/components/home/About";
import Certifications from "@/components/home/Certifications";
import Contact from "@/components/home/Contact";

// Order: who, how I work, selected work, also built and practice, a pause, the lab, experience, credentials, contact.
export default function Home() {
  return (
    <main>
      <Hero />
      <Horizon />
      <Exhibition />
      <Archive />
      <Coding />
      <Quote />
      <Play />
      <About />
      <Certifications />
      <Contact />
    </main>
  );
}
