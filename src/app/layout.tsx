import type { Metadata } from "next";
import "./globals.css";
import seoData from "@/data/seo.json";

export const metadata: Metadata = {
  title: {
    default: `${seoData.site.name} | ${seoData.site.tagline}`,
    template: `%s | ${seoData.site.name}`,
  },
  description: seoData.site.description,
  keywords: seoData.site.keywords,
  authors: [{ name: seoData.site.author }],
  openGraph: {
    title: seoData.site.openGraph.title,
    description: seoData.site.openGraph.description,
    type: "website",
    siteName: seoData.site.name,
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
