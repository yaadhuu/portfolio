import type { Metadata } from "next";
import { Instrument_Serif, Geist_Mono, Geist } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Motion from "@/components/providers/Motion";

const serif = Instrument_Serif({ weight: "400", style: ["normal", "italic"], subsets: ["latin"], variable: "--font-instrument", display: "swap" });
const sans = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Yeadhu Krishna — Machine learning and software",
  description: "Yeadhu Krishna builds machine learning systems, LLM applications and the software around them. Computer Science at VIT-AP, class of 2027."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${mono.variable} ${sans.variable} antialiased`}>
      <body><SmoothScroll>{children}<Motion /></SmoothScroll></body>
    </html>
  );
}
