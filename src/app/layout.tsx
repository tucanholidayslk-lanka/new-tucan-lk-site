import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/lib/siteConfig";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Tucan Holidays Sri Lanka | Outbound Tour Packages from Colombo (CMB)",
  description:
    "Book all-inclusive outbound tour packages from Colombo (CMB) in transparent LKR. Thailand, Malaysia, Singapore, Dubai with visa, Maldives honeymoons, Vietnam, Bali, Baku & Europe tours backed by London & Colombo offices.",
  keywords: [
    "outbound tour packages from Sri Lanka",
    "international holiday packages from Sri Lanka",
    "Thailand tour packages from Sri Lanka",
    "Malaysia tour packages from Sri Lanka",
    "Dubai tour packages from Sri Lanka with visa",
    "Maldives honeymoon packages from Sri Lanka",
    "best outbound travel agency in Colombo",
  ],
  icons: {
    icon: [
      { url: "/favicon.webp", type: "image/webp" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.webp",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "Tucan Holidays Sri Lanka | Outbound Tour Packages from Colombo (CMB)",
    description:
      "Transparent LKR outbound packages, Sri Lankan passport visa assistance, and London & Colombo dual-jurisdiction support.",
    siteName: "Tucan Holidays Sri Lanka",
    locale: "en_LK",
    type: "website",
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
    noarchive: true,
    nosnippet: true,
    noimageindex: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
      noarchive: true,
      nosnippet: true,
      nocache: true,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-LK"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans bg-toucan-cream text-toucan-charcoal">
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
