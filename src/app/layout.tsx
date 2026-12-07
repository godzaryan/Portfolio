import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@zakisheriff/liquid-glass/styles.css";
import "./globals.css";
import { portfolioData } from "@/config/portfolio";
import { SiteShell } from "@/components/navigation/SiteShell";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://godzaryan.vercel.app"),
  title: `${portfolioData.about.name} | ${portfolioData.about.role}`,
  description: portfolioData.about.bio,
  openGraph: {
    title: `${portfolioData.about.name} | ${portfolioData.about.role}`,
    description: portfolioData.about.bio,
    url: "https://godzaryan.vercel.app",
    siteName: "Akash Kumar Portfolio",
    images: [
      {
        url: "/images/avatars/matrix-avatar.png",
        width: 500,
        height: 500,
        alt: "Akash Kumar Emblem",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary",
    title: `${portfolioData.about.name} | ${portfolioData.about.role}`,
    description: portfolioData.about.bio,
    images: ["/images/avatars/matrix-avatar.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="min-h-full bg-obsidian text-bone antialiased">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
