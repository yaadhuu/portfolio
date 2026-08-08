"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import Overlay from "@/components/overlay/Overlay";

// Updated to match the exact number of frames in public/frames/desktop
const FRAME_COUNT = 144;
// Slightly larger window for faster scrubbing
const WINDOW_SIZE = 15;

type Breakpoint = "mobile" | "tablet" | "desktop";

function getBreakpoint(): Breakpoint {
  if (typeof window === "undefined") return "desktop";
  if (window.innerWidth < 768) return "mobile";
  if (window.innerWidth < 1024) return "tablet";
  return "desktop";
}

function getDPR() {
  return Math.min(window.devicePixelRatio || 1, 2);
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
    const ctx = canvas?.getContext("2d", { alpha: false });
    if (!canvas || !ctx) return;

    const img = imagesRef.current[index];
    // CRITICAL FIX: Do not clear canvas if image is not ready to prevent black flashes
    if (!img || !img.complete || img.naturalWidth === 0) return;

    const dpr = getDPR();
    const cW = canvas.width / dpr;
    const cH = canvas.height / dpr;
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

  useEffect(() => {
    const bp = getBreakpoint();
    setCurrentBp(bp);
    imagesRef.current = {};
    setLoaded(false);

    const handleResize = () => {
      const newBp = getBreakpoint();
      if (newBp !== bp) {
        setCurrentBp(newBp);
      }
      const canvas = canvasRef.current;
      if (canvas) {
        const dpr = getDPR();
        canvas.width = window.innerWidth * dpr;
        canvas.height = window.innerHeight * dpr;
        const ctx = canvas.getContext("2d", { alpha: false });
        if (ctx) ctx.scale(dpr, dpr);
        // On resize, redraw current frame
        drawImage(currentFrameRef.current, newBp);
      }
    };

    let timeoutId: NodeJS.Timeout;
    const debouncedResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(handleResize, 150);
    };

    window.addEventListener("resize", debouncedResize);
    handleResize(); // Initial setup

    const img0 = new Image();
    img0.src = getFrameUrl(0, bp);
    img0.onload = () => {
      imagesRef.current[0] = img0;
      setLoaded(true);
      drawImage(0, bp);
      loadWindow(0, bp);
    };

    return () => {
      window.removeEventListener("resize", debouncedResize);
      clearTimeout(timeoutId);
    };
  }, [drawImage, loadWindow]);

  const rafIdRef = useRef<number | null>(null);
  const pendingFrameRef = useRef<number | null>(null);

  useMotionValueEvent(frameIndex, "change", (latest) => {
    pendingFrameRef.current = Math.round(latest);
    if (rafIdRef.current == null) {
      rafIdRef.current = requestAnimationFrame(() => {
        rafIdRef.current = null;
        const frame = pendingFrameRef.current;
        if (frame !== null && frame !== currentFrameRef.current) {
          currentFrameRef.current = frame;
          loadWindow(frame, currentBp);
          drawImage(frame, currentBp);
        }
      });
    }
  });

  useEffect(() => {
    return () => {
      if (rafIdRef.current != null) cancelAnimationFrame(rafIdRef.current);
    };
  }, []);

  return (
    // 900vh spreads the 144 frames and the overlay beats over more scroll
    // distance, so each moment holds long enough to be read
    <section ref={containerRef} className="relative h-[900vh] w-full bg-[#0a0a0a]">
      {/* Loading indicator */}
      {!loaded && (
        <div className="fixed top-0 inset-x-0 z-50 h-[2px] bg-zinc-900">
          <div className="h-full bg-white/40 animate-pulse w-1/3" />
        </div>
      )}

      {/* Sticky viewport — canvas + overlay pinned while user scrolls through 600vh */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ display: loaded ? "block" : "none" }}
        />
        <Overlay scrollProgress={scrollYProgress} loaded={loaded} />
      </div>
    </section>
  );
}
