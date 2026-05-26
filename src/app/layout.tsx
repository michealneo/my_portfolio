import type React from "react";
import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ScrollTriggerSafety } from "@/components/scroll-trigger-safety";
import SocialWidget from "@/components/SocialWidget";
import { StructuredData, generateOrganizationSchema, generateWebSiteSchema } from "@/lib/structured-data";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
});

const defaultUrl = "https://amos-friday-ogbonna.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(defaultUrl),
  title: "Digital Content & Meta Ads Specialist | Amos Friday Ogbonna",
  description:
    "Digital Content Creator & Social Media Manager scaling brands with high-frequency short-form video and highly optimized Meta advertising campaigns.",
  keywords: [
    "Digital Content Creator",
    "Social Media Manager",
    "Video Production",
    "Meta Ads",
    "Meta Pixel",
    "Click-to-WhatsApp",
    "Amos Friday Ogbonna",
    "Amos Ogbonna",
    "Python Video Automation",
  ],

  // Open Graph
  openGraph: {
    title: "Digital Content & Meta Ads Specialist | Amos Friday Ogbonna",
    description:
      "Digital Content Creator & Social Media Manager scaling brands with high-frequency short-form video and highly optimized Meta advertising campaigns.",
    url: defaultUrl,
    siteName: "Amos Friday Ogbonna",
    images: [
      {
        url: `${defaultUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Amos Friday Ogbonna — Digital Content & Performance Marketing",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  // Twitter
  twitter: {
    card: "summary_large_image",
    title: "Digital Content & Meta Ads Specialist | Amos Friday Ogbonna",
    description:
      "Digital Content Creator & Social Media Manager scaling brands with high-frequency short-form video and highly optimized Meta advertising campaigns.",
    images: [`${defaultUrl}/og-image.png`],
  },

  // Additional metadata
  alternates: {
    canonical: defaultUrl,
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/icon",
    apple: "/apple-icon",
  },
  manifest: "/site.webmanifest",
  other: {
    "msapplication-TileColor": "#0a0a0a",
    "theme-color": "#0a0a0a",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = generateOrganizationSchema();
  const websiteSchema = generateWebSiteSchema();

  return (
    <html lang="en">
      <head>
        <StructuredData data={organizationSchema} />
        <StructuredData data={websiteSchema} />
      </head>
      <body className={`${inter.className} ${spaceGrotesk.variable} antialiased`}>
        <ScrollTriggerSafety />
        <SmoothScroll>
          <div className="bg-noise" />
          <Navbar />
          {children}
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
