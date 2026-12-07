import type { Metadata } from "next";
import { Instrument_Serif, Geist_Mono } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Motion from "@/components/providers/Motion";

const serif = Instrument_Serif({ weight: "400", style: ["normal", "italic"], subsets: ["latin"], variable: "--font-instrument", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Yeadhu Krishna — AI Engineer",
  description: "Yeadhu Krishna, AI engineer and final-year CSE student at VIT-AP. GenAI, ML and software: TrueFlood, StudyMind AI, Bliss, Lyra."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${mono.variable} antialiased`}>
      <body><SmoothScroll>{children}<Motion /></SmoothScroll></body>
    </html>
  );
}
