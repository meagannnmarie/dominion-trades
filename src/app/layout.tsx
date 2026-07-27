import type { Metadata } from "next";
import { Geist, Inter } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const siteUrl = "https://dominiontrades.com"; // TODO: update to final production domain

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Dominion Trades — Elevate Your Trading. Master Your Future.",
    template: "%s | Dominion Trades",
  },
  description:
    "Join a professional trading community focused on education, discipline, consistency, and long-term success. Live trade alerts, market insights, mentorship, and 1-on-1 coaching with Emond.",
  keywords: [
    "Dominion Trades",
    "trading community",
    "options trading education",
    "0DTE trading",
    "1-on-1 trading coaching",
    "Emond trading mentor",
    "trading discord",
  ],
  authors: [{ name: "Dominion Trades" }],
  creator: "Dominion Trades",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Dominion Trades",
    title: "Dominion Trades — Elevate Your Trading. Master Your Future.",
    description:
      "A professional trading community focused on education, discipline, consistency, and long-term success. Live alerts, mentorship, and 1-on-1 coaching with Emond.",
    images: [{ url: "/images/og-cover.jpg", width: 1200, height: 630, alt: "Dominion Trades" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dominion Trades — Elevate Your Trading. Master Your Future.",
    description:
      "A professional trading community focused on education, discipline, consistency, and long-term success.",
    images: ["/images/og-cover.jpg"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-matte-black">{children}</body>
    </html>
  );
}
