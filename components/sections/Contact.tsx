"use client";

import SplitText from "@/components/ui/SplitText";
import BlurText from "@/components/ui/BlurText";
import MagneticButton from "@/components/ui/MagneticButton";
import { ArrowUpRight } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 border-t border-border mt-24">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        <h2 className="font-sans font-extrabold text-[clamp(2.5rem,5vw,4.5rem)] tracking-tight text-text-primary mb-6">
          <SplitText text="Let's build something." />
        </h2>
        
        <BlurText 
          text="Open to internships, SDE roles, and research collabs." 
          delay={0.2}
          className="text-lg md:text-xl text-text-secondary mb-16"
        />

        <div className="flex flex-col sm:flex-row items-center gap-6 mb-32">
          <MagneticButton as="a" href="mailto:yeadhukrishna.p@gmail.com">
            <div className="px-8 py-4 rounded-full bg-accent-primary text-white font-semibold tracking-wide hover:bg-accent-primary/90 transition-colors flex items-center gap-2">
              Email Me &rarr;
            </div>
          </MagneticButton>
          
          <MagneticButton as="a" href="https://www.linkedin.com/in/yadhu-krishna-6424972bb/" target="_blank" rel="noopener noreferrer">
            <div className="px-8 py-4 rounded-full border border-border text-text-primary font-semibold tracking-wide hover:bg-bg-hover hover:border-border-hover transition-colors flex items-center gap-2">
              View LinkedIn <ArrowUpRight size={16} />
            </div>
          </MagneticButton>
          
          <MagneticButton as="a" href="https://github.com/yaadhuu" target="_blank" rel="noopener noreferrer">
            <div className="px-8 py-4 rounded-full border border-border text-text-primary font-semibold tracking-wide hover:bg-bg-hover hover:border-border-hover transition-colors flex items-center gap-2">
              GitHub @yaadhuu <ArrowUpRight size={16} />
            </div>
          </MagneticButton>
        </div>

        <footer className="w-full pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-text-muted">
          <div>
            yeadhukrishna.p@gmail.com &nbsp;&middot;&nbsp; +91-9544127372 &nbsp;&middot;&nbsp; Calicut, India
          </div>
          <div>
            Built with Next.js. Deployed on Vercel.
          </div>
        </footer>
      </div>
    </section>
  );
}
