import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { site, siteUrl } from "@/data/site";
import "./globals.css";

const sans = localFont({
  src: [
    { path: "./fonts/inter-400.woff", weight: "400" },
    { path: "./fonts/inter-500.woff", weight: "500" },
    { path: "./fonts/inter-600.woff", weight: "600" },
  ],
  variable: "--font-inter",
});
const display = localFont({
  src: "./fonts/inter-display-700.woff",
  weight: "700",
  variable: "--font-inter-display",
});

// Each page sets its own title, description and share data.
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: site.libraryName,
  description: site.libraryDescription,
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  );
}
