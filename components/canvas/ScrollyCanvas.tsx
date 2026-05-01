"use client";

import { useEffect, useRef, useCallback } from "react";
import { useScroll, motion, useTransform, useSpring } from "framer-motion";
import { useImagePreloader } from "@/hooks/useImagePreloader";

const FRAME_COUNT = 144; // Sync with constants

function getFrameUrl(index: number) {
  const paddedIndex = index.toString().padStart(3, "0");
  return `/sequence/${paddedIndex}.jpg`;
}

export default function ScrollyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const { loaded, progress, imagesRef } = useImagePreloader(FRAME_COUNT, getFrameUrl);
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  // Mouse rotation logic
  const mouseX = useSpring(0, { stiffness: 100, damping: 30 });
  const mouseY = useSpring(0, { stiffness: 100, damping: 30 });
  const rotateX = useTransform(mouseY, [-1, 1], [8, -8]);
  const rotateY = useTransform(mouseX, [-1, 1], [-8, 8]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      mouseX.set(x);
      mouseY.set(y);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const drawImage = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx || !imagesRef.current || imagesRef.current.length === 0) return;

    const img = imagesRef.current[Math.round(index)];
    if (!img || !img.complete) return;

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
  }, [imagesRef]);

  // Handle Resize and initial draw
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
        drawImage(0); // Just draw first frame as a static background layer
      }
    };
    
    window.addEventListener("resize", handleResize);
    if (loaded) handleResize();
    
    return () => window.removeEventListener("resize", handleResize);
  }, [drawImage, loaded]);

  return (
    <motion.div 
      style={{ opacity }} 
      className="fixed inset-0 z-0 pointer-events-none bg-black overflow-hidden perspective-[1000px]"
    >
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
      <motion.canvas
        ref={canvasRef}
        style={{ rotateX, rotateY, scale: 1.1 }}
        className="block w-full h-full object-cover origin-center"
      />
      {/* Cinematic Vignette */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)]" />
    </motion.div>
  );
}
