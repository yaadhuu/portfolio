"use client";

import SplitText from "@/components/ui/SplitText";
import BlurText from "@/components/ui/BlurText";
import StatusBadge from "@/components/ui/StatusBadge";
import Particles from "@/components/ui/Particles";
import MagneticButton from "@/components/ui/MagneticButton";

export default function HeroTransition() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-bg-primary pt-20">
      <Particles quantity={40} size={0.8} className="opacity-30" />
      
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-4xl mx-auto">
        <StatusBadge />
        
        <h1 className="mt-8 mb-6 font-sans font-extrabold text-[clamp(2.5rem,6vw,5rem)] tracking-tight text-text-primary leading-tight">
          <SplitText text="YEADHU KRISHNA" />
        </h1>
        
        <BlurText 
          text="Full-Stack Engineer \u00B7 AI/ML \u00B7 AWS Certified" 
          delay={0.2}
          className="font-sans text-lg md:text-2xl text-text-secondary font-medium tracking-wide"
        />

        <div className="mt-12 flex flex-col sm:flex-row items-center gap-6">
          <MagneticButton as="a" href="#projects">
            <div className="px-8 py-3 rounded-full bg-text-primary text-bg-primary font-semibold tracking-wide hover:bg-gray-200 transition-colors">
              View Projects
            </div>
          </MagneticButton>
          <MagneticButton as="a" href="/YeadhuKrishna_Resume.pdf">
            <div className="px-8 py-3 rounded-full border border-border text-text-primary font-semibold tracking-wide hover:bg-bg-hover hover:border-border-hover transition-colors">
              Download Resume
            </div>
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
