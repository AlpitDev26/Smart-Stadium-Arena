import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "StadiumIQ AI — The Intelligent Operating System for Smart Stadiums",
  description:
    "AI-powered Smart Stadium Operating System for FIFA World Cup 2026. Real-time crowd intelligence, generative AI assistance, smart navigation, and predictive analytics for 80,000+ capacity venues.",
  keywords: [
    "StadiumIQ",
    "AI",
    "Smart Stadium",
    "FIFA World Cup 2026",
    "Crowd Intelligence",
    "Stadium Operations",
    "Generative AI",
  ],
  authors: [{ name: "StadiumIQ AI" }],
  openGraph: {
    title: "StadiumIQ AI — Smart Stadium Operating System",
    description: "The Intelligent Operating System for FIFA World Cup 2026 Smart Stadiums",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
