import type { Metadata, Viewport } from "next";
import "./globals.css";
import seoData from "@/data/seo.json";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#1a1a1a",
};

export const metadata: Metadata = {
  title: {
    default: `${seoData.site.name} | ${seoData.site.tagline}`,
    template: `%s | ${seoData.site.name}`,
  },
  description: seoData.site.description,
  keywords: seoData.site.keywords,
  authors: [{ name: seoData.site.author }],
  creator: seoData.site.author,
  publisher: seoData.site.author,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: seoData.site.openGraph.title,
    description: seoData.site.openGraph.description,
    type: "website",
    siteName: seoData.site.name,
    locale: "en_US",
    url: seoData.site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: seoData.site.openGraph.title,
    description: seoData.site.openGraph.description,
  },
  manifest: "/site.webmanifest",
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  metadataBase: new URL(seoData.site.url),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
