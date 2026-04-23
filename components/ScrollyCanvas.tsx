"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";
import { FRAME_COUNT, SCROLL_COPY } from "@/lib/constants";

type Props = {
  onProgress: (value: number) => void;
  onReady: () => void;
};

// Frames live at /sequence/000.jpg … /sequence/143.jpg
const resolveFramePath = (index: number) =>
  `/sequence/${index.toString().padStart(3, "0")}.jpg`;

export default function ScrollyCanvas({ onProgress, onReady }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const loadedRef = useRef(false);
  const framesRef = useRef<(HTMLImageElement | null)[]>(Array.from({ length: FRAME_COUNT }, () => null));
  const rafRef = useRef<number | null>(null);
  const frameRef = useRef(0);
  const reducedMotionRef = useRef(false);

  useEffect(() => {
    reducedMotionRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const frameProgress = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  const drawFrame = useCallback((index: number) => {
    const canvas = canvasRef.current;
    const frame = framesRef.current[index];
    if (!canvas || !frame) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const dpr = window.devicePixelRatio || 1;
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    context.clearRect(0, 0, width, height);

    const ratio = Math.max(width / frame.width, height / frame.height);
    const dw = frame.width * ratio;
    const dh = frame.height * ratio;
    context.drawImage(frame, (width - dw) / 2, (height - dh) / 2, dw, dh);
  }, []);

  useEffect(() => {
    let loaded = 0;
    let readyFired = false;
    let cancelled = false;
    onProgress(0);

    const markLoaded = (index: number) => {
      loaded += 1;
      onProgress(Math.round((loaded / FRAME_COUNT) * 100));

      // Fire onReady as soon as frame 0 is available so the loader dismisses
      if (!readyFired && framesRef.current[0]) {
        readyFired = true;
        loadedRef.current = true;
        drawFrame(0);
        onReady();
      }
    };

    const loadOne = (index: number) =>
      new Promise<void>((resolve) => {
        if (cancelled) return resolve();
        const img = new Image();
        img.src = resolveFramePath(index);
        img.onload = () => {
          framesRef.current[index] = img;
          markLoaded(index);
          resolve();
        };
        img.onerror = () => {
          markLoaded(index); // count failed frames too so progress reaches 100%
          resolve();
        };
      });

    // Load frame 0 first so onReady fires quickly, then load the rest
    loadOne(0).then(() => {
      if (cancelled) return;
      Promise.all(
        Array.from({ length: FRAME_COUNT - 1 }, (_, i) => loadOne(i + 1))
      );
    });

    return () => {
      cancelled = true;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [drawFrame, onProgress, onReady]);


  useEffect(() => {
    const unsubscribe = frameProgress.on("change", (value) => {
      if (!loadedRef.current || reducedMotionRef.current) return;
      frameRef.current = Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(value)));
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(() => drawFrame(frameRef.current));
    });
    return () => unsubscribe();
  }, [drawFrame, frameProgress]);

  useEffect(() => {
    const handleResize = () => drawFrame(frameRef.current);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [drawFrame]);

  return (
    <section ref={sectionRef} className="relative h-[500vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <canvas ref={canvasRef} className="h-full w-full bg-[#0a0a0b]" />
        <div className="pointer-events-none absolute inset-0">
          {SCROLL_COPY.map((copy) => (
            <OverlayCopy key={copy.title} {...copy} progress={scrollYProgress} />
          ))}
        </div>
      </div>
    </section>
  );
}

function OverlayCopy({
  title,
  body,
  align,
  range,
  progress,
}: {
  title: string;
  body: string;
  align: "left" | "center" | "right";
  range: readonly [number, number];
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const opacity = useTransform(progress, [range[0], (range[0] + range[1]) / 2, range[1]], [0, 1, 0]);
  const y = useTransform(progress, [range[0], range[1]], [48, -48]);
  const alignClass =
    align === "left" ? "items-start text-left pl-[8vw]" : align === "right" ? "items-end text-right pr-[8vw]" : "items-center text-center";

  return (
    <motion.div style={{ opacity, y }} className={`absolute inset-0 flex justify-center ${alignClass}`}>
      <div className="max-w-3xl self-center px-6">
        <p className="font-display text-4xl font-semibold text-[#ededed] md:text-7xl">{title}</p>
        <p className="mt-4 max-w-2xl text-base text-[#8a8a8a] md:text-xl">{body}</p>
      </div>
    </motion.div>
  );
}
