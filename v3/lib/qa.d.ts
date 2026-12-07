// Dev-only QA hook set by the home and lab shells (recordings and tests seek and read frame stats).
export {};
declare global {
  interface Window {
    __qa?: {
      seek: (y: number) => void;
      stats: () => {draws: number; lost: boolean; webgl: boolean; scrolling: "lenis" | "native"};
    };
  }
}
