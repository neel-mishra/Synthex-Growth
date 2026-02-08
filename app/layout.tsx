import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700'],
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Synthex Growth | Scalable Growth, Engineered for Precision",
  description: "Growth systems for SaaS. We unite data, automation, and acquisition into one compounding engine. Seed to Series B. Book a 30-min audit.",
  icons: {
    icon: ["/images/synthex-logo.png"],
    apple: ["/images/synthex-logo.png"],
  },
  manifest: "/manifest.json",
  openGraph: {
    title: "Synthex Growth | Scalable Growth, Engineered for Precision",
    description: "Growth systems for SaaS. Unified systems. Automated decisions. Predictable growth.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-[#1A1A1A] text-white antialiased min-h-screen overflow-x-hidden`}>{children}</body>
    </html>
  );
}
