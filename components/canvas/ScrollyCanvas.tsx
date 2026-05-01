"use client";

import { useEffect, useRef, useCallback } from "react";
import { useScroll, motion } from "framer-motion";
import { useImagePreloader } from "@/hooks/useImagePreloader";
import { gsap } from "gsap";

const FRAME_COUNT = 144; // Sync with constants

function getFrameUrl(index: number) {
  const paddedIndex = index.toString().padStart(3, "0");
  return `/sequence/${paddedIndex}.jpg`;
}

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameRef = useRef({ index: 0 });
  
  const { loaded, progress, imagesRef } = useImagePreloader(FRAME_COUNT, getFrameUrl);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const drawImage = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !imagesRef.current || imagesRef.current.length === 0) return;

    const img = imagesRef.current[Math.round(index)];
    if (!img || !img.complete) return;

    // Use window dimensions for drawing on scaled context
    const cW = window.innerWidth;
    const cH = window.innerHeight;
    const iW = img.width;
    const iH = img.height;

    const scale = Math.max(cW / iW, cH / iH);
    const w = iW * scale;
    const h = iH * scale;
    const x = (cW - w) / 2;
    const y = (cH - h) / 2;

    ctx.clearRect(0, 0, cW, cH);
    ctx.drawImage(img, x, y, w, h);
  }, []);

  // GSAP Interpolation for ultra-smooth scrolling
  useEffect(() => {
    if (!loaded) return;

    const unsubscribe = scrollYProgress.on("change", (latest) => {
      const targetFrame = latest * (FRAME_COUNT - 1);
      
      gsap.to(frameRef.current, {
        index: targetFrame,
        duration: 0.5,
        ease: "power2.out",
        onUpdate: () => {
          drawImage(frameRef.current.index);
        },
        overwrite: true
      });
    });

    return () => unsubscribe();
  }, [loaded, scrollYProgress, drawImage]);

  // Handle Resize
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        const dpr = window.devicePixelRatio || 1;
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.scale(dpr, dpr);
        }
        drawImage(frameRef.current.index);
      }
    };
    
    window.addEventListener("resize", handleResize);
    handleResize();
    
    return () => window.removeEventListener("resize", handleResize);
  }, [drawImage]);

  return (
    <div ref={containerRef} className="relative h-[800vh] w-full bg-black">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {!loaded && (
          <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center"
            >
              <span className="font-syne text-white text-6xl font-bold tracking-tighter mb-8">YK</span>
              <div className="w-64 h-[1px] bg-white/10 relative">
                <motion.div 
                  className="absolute inset-y-0 left-0 bg-white"
                  style={{ width: `${progress * 100}%` }}
                />
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-zinc-500 mt-6">
                Initializing Visual System — {Math.round(progress * 100)}%
              </span>
            </motion.div>
          </div>
        )}
        <canvas
          ref={canvasRef}
          className="block w-screen h-screen object-cover pointer-events-none"
        />
        {/* Cinematic Vignette */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />
      </div>
    </div>
  );
}
