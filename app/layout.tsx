import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { Archivo } from "next/font/google";
import "./globals.css";
const archivo = Archivo({ subsets: ["latin"], variable: "--font-archivo", display: "swap" });
export const metadata: Metadata = {
 title: "Yeadhu Krishna — Engineering is art",
 description: "Software, machine learning, and creative experiments by Yeadhu Krishna. Explore Dithering Web, Lyra, and DevOS.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
 return <html lang="en"><body className={`${GeistSans.variable} ${GeistMono.variable} ${archivo.variable}`}>{children}</body></html>;
}
