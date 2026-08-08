import type { Metadata } from "next";
import "./globals.css";
import LenisProvider from "@/components/layout/LenisProvider";
import NoiseOverlay from "@/components/ui/NoiseOverlay";
import Gridlines from "@/components/ui/Gridlines";
import Navbar from "@/components/layout/Navbar";

import localFont from "next/font/local";
import { GeistMono } from "geist/font/mono";
import { Space_Grotesk, Instrument_Serif } from "next/font/google";

const satoshi = localFont({
  src: "../public/fonts/Satoshi-Variable.woff2",
  variable: "--font-satoshi",
  display: "swap",
  weight: "300 900",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
});

export const metadata: Metadata = {
  title: "Yeadhu Krishna — Software Engineer",
  description: "Building performance-driven digital experiences. Portfolio of Yeadhu Krishna.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${GeistMono.variable} ${satoshi.variable} ${spaceGrotesk.variable} ${instrumentSerif.variable} font-sans antialiased bg-background text-text-primary min-h-screen overflow-x-hidden`}
      >
        <a href="#about" className="skip-link">Skip to content</a>
        <NoiseOverlay />
        <LenisProvider>
          <Navbar />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}
