"use client";

import { useState, useEffect } from "react";

export function useImagePreloader(frameCount: number, getFrameUrl: (index: number) => string) {
  const [loaded, setLoaded] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let loadedCount = 0;
    const images: HTMLImageElement[] = [];

    const loadImages = async () => {
      // Load in batches to avoid ERR_INSUFFICIENT_RESOURCES
      const BATCH_SIZE = 10;
      for (let i = 0; i < frameCount; i += BATCH_SIZE) {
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
              images.push(img);
            })
          );
        }
        await Promise.all(batchPromises);
      }
      setLoaded(true);
    };

    loadImages();

    return () => {
      // Cleanup if needed
      images.forEach((img) => {
        img.onload = null;
        img.onerror = null;
      });
    };
  }, [frameCount, getFrameUrl]);

  return { loaded, progress };
}
