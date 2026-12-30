import type { Metadata, Viewport } from "next";
import { GeistPixelCircle } from "geist/font/pixel";
import { Fragment_Mono, Geist, Geist_Mono, Inter } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { SmoothScroll } from "@/components/SmoothScroll";
import { SiteFooter } from "@/components/SiteFooter";

// Geist Sans — free Vercel typeface; closest free substitute to Adaption
// Labs's stkBureauSans (Sharp Type, paid). Becomes the new default body
// type for the light-theme refresh.
const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const fragmentMono = Fragment_Mono({
  variable: "--font-fragment-mono",
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Julian Zhu · Portfolio",
  description:
    "Julian Yutong Zhu, Creative Technologist based in London. Designing AI-enabled creative workflows where emerging tech and human craft meet.",
  metadataBase: new URL("https://julianz.space"),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
      { url: "/icons/julian-icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.ico",
  },
  openGraph: {
    title: "Julian Zhu · Portfolio",
    description:
      "Creative Technologist based in London. Featured in The Guardian (2026). Awards: Red Dot, IDA, EUPD.",
    url: "https://julianz.space",
    siteName: "julianz.space",
    images: [
      {
        url: "/thumbnails/co-cerebral.jpg",
        width: 1600,
        height: 1600,
        alt: "Co-Cerebral project thumbnail by Julian Yutong Zhu",
      },
    ],
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Julian Zhu · Portfolio",
    description:
      "Creative Technologist based in London. Featured in The Guardian (2026). Awards: Red Dot, IDA, EUPD.",
    images: ["/thumbnails/co-cerebral.jpg"],
  },
};

export const viewport: Viewport = {
  colorScheme: "only light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${inter.variable} ${geistMono.variable} ${fragmentMono.variable} ${GeistPixelCircle.variable}`}
    >
      <body>
        <SmoothScroll />
        <Navbar />
        {children}
        <SiteFooter />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
