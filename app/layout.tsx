import type { Metadata } from "next";
import {
  Barlow_Condensed,
  Cormorant_Garamond,
  DM_Sans,
} from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { SmoothScroll } from "@/components/SmoothScroll";
import { AtelierProvider } from "@/components/AtelierContext";

const displayFont = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
  display: "swap",
});

const sansFont = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
  display: "swap",
});

const serifFont = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

/* TODO: Update metadataBase and location string before production deploy */
export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://mathewosatelier.example"
  ),
  title: "Mathewos Atelier",
  description: "Painter based in Addis Ababa, Ethiopia.",
  openGraph: {
    type: "website",
    siteName: "Mathewos Atelier",
    title: "Mathewos Atelier",
    description: "Painter based in Addis Ababa, Ethiopia.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Mathewos Atelier — Contemporary Painter Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mathewos Atelier",
    description: "Painter based in Addis Ababa, Ethiopia.",
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${displayFont.variable} ${sansFont.variable} ${serifFont.variable}`}
    >
      <body className="min-h-screen bg-bg text-fg antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-bg"
        >
          Skip to main content
        </a>
        <MotionProvider>
          <AtelierProvider>
            <SmoothScroll>{children}</SmoothScroll>
          </AtelierProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
