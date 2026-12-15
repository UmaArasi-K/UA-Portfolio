import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { site } from "@/content/site";
import { applySavedThemeScript } from "@/lib/theme";
import { getSiteUrl } from "@/lib/getSiteUrl";
import "./globals.css";

const displayFont = Fraunces({ subsets: ["latin"], variable: "--font-display", display: "swap" });
const bodyFont = Inter({ subsets: ["latin"], variable: "--font-body", display: "swap" });

const pageTitle = `${site.name} · ${site.title}`;

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: pageTitle,
  description: site.seo.description,
  openGraph: {
    title: pageTitle,
    description: site.seo.description,
    url: "/",
    siteName: site.name,
    type: "website",
    locale: "en_IN",
  },
  twitter: { card: "summary_large_image", title: pageTitle, description: site.seo.description },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#07090b",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={`${displayFont.variable} ${bodyFont.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: applySavedThemeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
