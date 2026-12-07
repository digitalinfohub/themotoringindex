import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/site/header";
import { Footer } from "@/components/site/footer";
import { JsonLd } from "@/components/seo/json-ld";
import { buildSearchIndex } from "@/lib/search";
import {
  absoluteUrl,
  organizationSchema,
  websiteSchema,
} from "@/lib/seo";
import { site } from "@/lib/site";

const archivo = localFont({
  src: [
    {
      path: "./fonts/archivo-normal-100_900.woff2",
      weight: "100 900",
      style: "normal",
    },
    {
      path: "./fonts/archivo-italic-100_900.woff2",
      weight: "100 900",
      style: "italic",
    },
  ],
  variable: "--font-sans",
  display: "swap",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
  preload: true,
});

const sourceSerif = localFont({
  src: [
    {
      path: "./fonts/source-serif-4-normal-200_900.woff2",
      weight: "200 900",
      style: "normal",
    },
    {
      path: "./fonts/source-serif-4-italic-200_900.woff2",
      weight: "200 900",
      style: "italic",
    },
  ],
  variable: "--font-serif",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
  preload: false,
});

const plexMono = localFont({
  src: [
    { path: "./fonts/ibm-plex-mono-normal-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-mono-normal-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-mono",
  display: "swap",
  fallback: ["ui-monospace", "SFMono-Regular", "monospace"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "The Motoring Index — Cars. Reviews. Knowledge.",
    template: "%s — The Motoring Index",
  },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: absoluteUrl("/about") }],
  category: "Automotive",
  keywords: [
    "UK car reviews",
    "car buying advice",
    "car finance calculator",
    "car running costs",
    "electric cars UK",
    "car comparison",
  ],
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    title: "The Motoring Index — Cars. Reviews. Knowledge.",
    description: site.description,
    images: [
      {
        url: absoluteUrl("/img/og.png"),
        width: 1200,
        height: 630,
        alt: "The Motoring Index — Cars. Reviews. Knowledge.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Motoring Index — Cars. Reviews. Knowledge.",
    description: site.description,
    images: [absoluteUrl("/img/og.png")],
  },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  themeColor: "#121316",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const entries = buildSearchIndex();
  const headerDate = new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/London",
  })
    .formatToParts(new Date())
    .filter((part) => part.type !== "literal")
    .map((part) => part.value)
    .join(" ");

  return (
    <html
      lang="en-GB"
      className={`${archivo.variable} ${sourceSerif.variable} ${plexMono.variable}`}
    >
      <body>
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <Header entries={entries} date={headerDate} />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
