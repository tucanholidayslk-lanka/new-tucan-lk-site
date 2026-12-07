import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import PublicChrome from "@/components/PublicChrome";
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
      { url: "/favicon.ico", sizes: "48x48", type: "image/x-icon" },
      { url: "/favicon-48x48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon-192x192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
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
      <head>
        <Script
          id="gtm-script"
          src="https://www.googletagmanager.com/gtm.js?id=GTM-5FS3P8F5"
          strategy="afterInteractive"
        />
        <Script id="gtm-datalayer" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
          `}
        </Script>
      </head>
      <body className="min-h-full flex flex-col font-sans bg-toucan-cream text-toucan-charcoal">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5FS3P8F5"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <PublicChrome>{children}</PublicChrome>
      </body>
    </html>
  );
}
