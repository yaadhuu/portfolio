"use client";

import { useEffect, useRef, useCallback } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useImagePreloader } from "@/hooks/useImagePreloader";

const FRAME_COUNT = 105;

function getFrameUrl(index: number) {
  const paddedIndex = index.toString().padStart(3, "0");
  return `/sequence/${paddedIndex}.jpg`;
}

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const { loaded, progress } = useImagePreloader(FRAME_COUNT, getFrameUrl);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);
  
  // Cache images for instant drawing
  const imagesRef = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    // Preload images into memory for the canvas drawing
    const loadImages = () => {
      const images: HTMLImageElement[] = [];
      for (let i = 0; i < FRAME_COUNT; i++) {
        const img = new Image();
        img.src = getFrameUrl(i);
        images.push(img);
      }
      imagesRef.current = images;
    };
    loadImages();
  }, []);

  const drawImage = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const img = imagesRef.current[index];
    if (!img || !img.complete) return;

    // Handle responsive object-fit: cover equivalent for canvas
    const cW = canvas.width;
    const cH = canvas.height;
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

  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (loaded) {
      drawImage(Math.round(latest));
    }
  });

  // Handle Resize
  useEffect(() => {
    const handleResize = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        drawImage(Math.round(frameIndex.get()));
      }
    };
    
    window.addEventListener("resize", handleResize);
    handleResize(); // Initial size
    
    return () => window.removeEventListener("resize", handleResize);
  }, [drawImage, frameIndex]);

  // Initial draw once loaded
  useEffect(() => {
    if (loaded) {
      drawImage(0);
    }
  }, [loaded, drawImage]);

  return (
    <div ref={containerRef} className="relative h-[500vh] w-full bg-black">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        {!loaded && (
          <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-black text-white">
            <span className="font-mono text-white text-4xl font-bold mb-4">YK</span>
            <div className="w-48 h-1 bg-zinc-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-white transition-all duration-300" 
                style={{ width: `${progress * 100}%` }}
              />
            </div>
            <span className="font-mono text-xs text-zinc-500 mt-4">Loading sequence... {Math.round(progress * 100)}%</span>
          </div>
        )}
        <canvas
          ref={canvasRef}
          className="h-full w-full object-cover"
        />
      </div>
    </div>
  );
}
