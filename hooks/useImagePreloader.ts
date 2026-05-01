"use client";

import { useState, useEffect, useRef } from "react";

export function useImagePreloader(frameCount: number, getFrameUrl: (index: number) => string) {
  const [loaded, setLoaded] = useState(false);
  const [progress, setProgress] = useState(0);
  const imagesRef = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    let loadedCount = 0;
    const images: HTMLImageElement[] = [];

    const loadImages = async () => {
      // Load first frame immediately to unblock UI
      await new Promise<void>((resolve) => {
        const firstImg = new Image();
        firstImg.src = getFrameUrl(0);
        firstImg.onload = () => {
          images[0] = firstImg;
          loadedCount++;
          setProgress(loadedCount / frameCount);
          setLoaded(true); // Unblock UI!
          resolve();
        };
        firstImg.onerror = () => {
          setLoaded(true); // Unblock even on error
          resolve();
        };
      });

      // Load remaining in background
      const BATCH_SIZE = 6;
      for (let i = 1; i < frameCount; i += BATCH_SIZE) {
        const batchPromises = [];
        for (let j = 0; j < BATCH_SIZE && i + j < frameCount; j++) {
          const index = i + j;
          batchPromises.push(
            new Promise<void>((resolve) => {
              const img = new Image();
              img.src = getFrameUrl(index);
              
              const onComplete = () => {
                loadedCount++;
                setProgress(loadedCount / frameCount);
                resolve();
              };

              img.onload = onComplete;
              img.onerror = onComplete;
              images[index] = img;
            })
          );
        }
        await Promise.all(batchPromises);
      }
      imagesRef.current = images;
    };

    loadImages();

    return () => {
      images.forEach((img) => {
        if (img) {
          img.onload = null;
          img.onerror = null;
        }
      });
    };
  }, [frameCount, getFrameUrl]);

  return { loaded, progress, imagesRef };
}
