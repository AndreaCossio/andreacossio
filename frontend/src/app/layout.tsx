import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  authors: [{ name: site.name }],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.title,
    description:
      "Senior Appian Developer with a generalist engineering mindset — enterprise BPM, backend automation, full-stack apps, and a self-hosted homelab.",
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: "Portfolio of Andrea Cossio, Senior Appian Developer based in Zurich, Switzerland.",
  },
};

export const viewport: Viewport = {
  themeColor: "#050d1d",
};

// Variable font, downloaded at build time and served from this site.
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });

/** The document shell around every page. */
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={manrope.variable}>
      <body>{children}</body>
    </html>
  );
}
