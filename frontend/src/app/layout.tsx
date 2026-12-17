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
    description: site.description,
  },
  // The title, description, and image come from Open Graph. The image is opengraph-image.tsx.
  twitter: { card: "summary_large_image" },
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
