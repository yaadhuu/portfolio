import type { Metadata } from "next";
import "lenis/dist/lenis.css";
import "./globals.css";
import {siteUrl} from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Yadhu Krishna · Computer Science student building machine-learning systems",
  description: "Portfolio of Yadhu Krishna, B.Tech CSE at VIT-AP: TrueFlood, Bliss, FedSentry, StudyMind AI, Lyra and more.",
  alternates: {canonical: "./"},
  openGraph: {type: "website", siteName: "Yadhu Krishna", locale: "en_IN"},
  twitter: {card: "summary_large_image"},
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  // suppressHydrationWarning: the home opening script sets data-opening on <html> before hydration.
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
