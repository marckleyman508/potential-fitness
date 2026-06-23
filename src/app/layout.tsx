import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteConfig } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://potentialofhuman.com"),
  title: {
    default: "Potential of Human | Adaptive Training for Disabilities",
    template: "%s | Potential of Human",
  },
  description:
    "Online adaptive personal training for people with disabilities, injuries, special needs, and mobility limitations who want to recover, build strength, and get in better shape.",
  applicationName: siteConfig.name,
  keywords: [
    "adaptive personal training",
    "adaptive training for disabilities",
    "disability fitness coaching",
    "injury recovery training",
    "mobility and strength training",
    "Marc Kleyman",
  ],
  openGraph: {
    title: "Potential of Human | Adaptive Training for Disabilities",
    description:
      "Adaptive training for people with disabilities, injuries, and mobility limitations who want to recover, build strength, and improve quality of life.",
    url: "https://potentialofhuman.com",
    siteName: siteConfig.name,
    type: "website",
  },
  other: {
    "google-analytics-placeholder": "Add GA4 measurement ID with next/script when ready.",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
