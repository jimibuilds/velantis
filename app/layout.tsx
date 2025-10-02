import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Velantis - AI-Powered B2B Solutions",
  description: "Building intelligent software that solves real problems and drives measurable results. Micro-SaaS products, AI automation, and custom solutions for modern businesses.",
  keywords: ["AI solutions", "B2B software", "SaaS", "automation", "custom software"],
  authors: [{ name: "Velantis" }],
  openGraph: {
    title: "Velantis - AI-Powered B2B Solutions",
    description: "Building intelligent software that solves real problems and drives measurable results.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
