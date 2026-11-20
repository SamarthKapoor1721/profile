import type { Metadata } from "next";
import { existsSync } from "node:fs";
import { join } from "node:path";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CommandPalette from "@/components/ui/command-palette";
import { siteUrl, siteConfig } from "@/lib/site";

const sans = localFont({
  src: [
    { path: "./fonts/almarai-300.woff2", weight: "300" },
    { path: "./fonts/almarai-400.woff2", weight: "400" },
    { path: "./fonts/almarai-700.woff2", weight: "700" },
    { path: "./fonts/almarai-800.woff2", weight: "800" },
  ],
  variable: "--font-sans",
  display: "swap",
});

const serif = localFont({
  src: "./fonts/instrument-serif-italic.woff2",
  weight: "400",
  style: "italic",
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteConfig.title,
    template: "%s · Samarth Kapoor",
  },
  description: siteConfig.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const hasResume = existsSync(join(process.cwd(), "public", siteConfig.resumeUrl));

  return (
    <html lang="en" data-theme="dark" className={`${sans.variable} ${serif.variable}`}>
      <body className="min-h-screen">
        <CommandPalette>
          <a href="#main-content" className="skip-link">Skip to content</a>
          <Navbar hasResume={hasResume} />
          <main id="main-content">{children}</main>
          <Footer />
        </CommandPalette>
      </body>
    </html>
  );
}
