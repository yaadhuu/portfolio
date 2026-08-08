"use client";

/*
  LOADING STRATEGY CONFIRMATION:
  - We define a FRAME_COUNT of 100.
  - Breakpoints decide the folder: mobile (<768px), tablet (<1024px), desktop (>=1024px).
  - We load frame 0 FIRST and wait for it. Once loaded, the canvas draws it and reveals the page (setLoaded(true)).
  - After frame 0 loads, we DO NOT issue 100 image requests. Instead, a useEffect tracks the current frame index.
  - As the frame index changes (via scroll), we compute a moving window (currentFrame - 10 to currentFrame + 10).
  - We only instantiate new Image() and set src for frames within this window that haven't been loaded yet.
  - This ensures we never spam the network with 80+ requests, keeping the initial payload tiny and performance high.
*/

import { useEffect, useRef, useState, useCallback } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import Overlay from "@/components/overlay/Overlay";

const FRAME_COUNT = 100;
const WINDOW_SIZE = 10;

type Breakpoint = "mobile" | "tablet" | "desktop";

function getBreakpoint(): Breakpoint {
  if (typeof window === "undefined") return "desktop";
  if (window.innerWidth < 768) return "mobile";
  if (window.innerWidth < 1024) return "tablet";
  return "desktop";
}

function getFrameUrl(index: number, bp: Breakpoint) {
  const paddedIndex = index.toString().padStart(3, "0");
  return `/frames/${bp}/frame_${paddedIndex}.jpg`;
}

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<Record<number, HTMLImageElement>>({});

  const [loaded, setLoaded] = useState(false);
  const [currentBp, setCurrentBp] = useState<Breakpoint>("desktop");
  const currentFrameRef = useRef(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Map scroll progress 0-1 to frame index 0-(FRAME_COUNT-1)
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  const drawImage = useCallback((index: number, bp: Breakpoint) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const img = imagesRef.current[index];
    if (!img || !img.complete) return; // if not loaded yet, skip draw (will draw when loaded)

    const cW = canvas.width / (window.devicePixelRatio || 1);
    const cH = canvas.height / (window.devicePixelRatio || 1);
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

  const loadWindow = useCallback((centerIndex: number, bp: Breakpoint) => {
    const start = Math.max(0, centerIndex - WINDOW_SIZE);
    const end = Math.min(FRAME_COUNT - 1, centerIndex + WINDOW_SIZE);

    for (let i = start; i <= end; i++) {
      if (!imagesRef.current[i]) {
        const img = new Image();
        img.src = getFrameUrl(i, bp);
        img.onload = () => {
          // If this image finishes loading and it's the current frame, draw it immediately
          if (currentFrameRef.current === i) {
            drawImage(i, bp);
          }
        };
        imagesRef.current[i] = img;
      }
    }
  }, [drawImage]);

  // Initial load & Resize logic
  useEffect(() => {
    const bp = getBreakpoint();
    setCurrentBp(bp);

    // Reset cache on breakpoint change (optional, but good for crispness)
    imagesRef.current = {};
    setLoaded(false);

    // Setup canvas resolution
    const handleResize = () => {
      const newBp = getBreakpoint();
      if (newBp !== bp) {
        // We could trigger a full reload here, but for now just update canvas size
        setCurrentBp(newBp);
      }
      const canvas = canvasRef.current;
      if (canvas) {
        const dpr = window.devicePixelRatio || 1;
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.scale(dpr, dpr);
        }
        drawImage(currentFrameRef.current, newBp);
      }
    };

    // Debounce resize
    let timeoutId: NodeJS.Timeout;
    const debouncedResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(handleResize, 150);
    };

    window.addEventListener("resize", debouncedResize);
    handleResize(); // Initial setup

    // Load frame 0 first
    const img0 = new Image();
    img0.src = getFrameUrl(0, bp);
    img0.onload = () => {
      imagesRef.current[0] = img0;
      setLoaded(true);
      drawImage(0, bp);
      // Preload initial window
      loadWindow(0, bp);
    };

    return () => {
      window.removeEventListener("resize", debouncedResize);
      clearTimeout(timeoutId);
    };
  }, [drawImage, loadWindow]);

  // Sync scroll to frame
  useMotionValueEvent(frameIndex, "change", (latest) => {
    const frame = Math.round(latest);
    if (frame !== currentFrameRef.current) {
      currentFrameRef.current = frame;
      loadWindow(frame, currentBp);
      drawImage(frame, currentBp);
    }
  });

  return (
    <div ref={containerRef} className="relative h-[500vh] w-full bg-[#0a0a0a]" style={{ position: "relative" }}>
      {/* Slim top progress bar — only visible while loading frame 0 */}
      {!loaded && (
        <div className="fixed top-0 inset-x-0 z-50 h-[2px] bg-zinc-900">
          <div className="h-full bg-blue-500/60 animate-pulse w-1/3" />
        </div>
      )}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
        <canvas
          ref={canvasRef}
          className="block w-screen h-screen pointer-events-none"
          style={{ display: loaded ? "block" : "none" }}
        />
        {/* Subtle vignette */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.5)_100%)]" />
        <Overlay scrollProgress={scrollYProgress} loaded={loaded} />
      </div>
    </div>
  );
}
