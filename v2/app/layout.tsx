import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { GeistMono } from "geist/font/mono";
import SmoothScroll from "@/components/SmoothScroll";
import Menu from "@/components/Menu";
import Footer from "@/components/Footer";
import Cursor from "@/components/Cursor";
import CommandPalette from "@/components/CommandPalette";
import "./globals.css";

const satoshi = localFont({
  src: "../public/fonts/Satoshi-Variable.woff2",
  weight: "300 900",
  variable: "--font-satoshi",
  display: "swap",
});

const serif = localFont({
  src: [
    { path: "../public/fonts/instrument-serif-latin-400-normal.woff2", style: "normal", weight: "400" },
    { path: "../public/fonts/instrument-serif-latin-400-italic.woff2", style: "italic", weight: "400" },
  ],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Yadhu Krishna — AI/ML & Full-Stack Engineer",
  description: "Building intelligent systems from neural architectures to scalable interfaces.",
};

export const viewport: Viewport = { themeColor: "#0d0c0b" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${satoshi.variable} ${serif.variable} ${GeistMono.variable}`}>
      <body>
        <SmoothScroll />
        <Menu />
        {children}
        <Footer />
        <CommandPalette />
        <Cursor />
      </body>
    </html>
  );
}
