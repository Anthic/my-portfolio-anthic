import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import FireCursor from "@/components/Cursor/FireCursor";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Anthic Kumar Singh | Portfolio",
  description:
    "Premium portfolio experience built with Next.js, GSAP, and Lenis.",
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
      suppressHydrationWarning
    >
      <body
        className="min-h-full bg-[#090909] text-white"
        suppressHydrationWarning
      >
        {children}
        <FireCursor />
      </body>
    </html>
  );
}
