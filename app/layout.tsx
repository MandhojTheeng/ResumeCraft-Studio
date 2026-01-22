import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: {
    default: "ResumeCraft Studio | The Architectural Resume Standard",
    template: "%s | ResumeCraft Studio"
  },
  description: "Build technically perfect, ATS-optimized resumes and cover letters. Minimalist design meets high-performance career documentation.",
  keywords: ["ATS Resume Builder", "Professional Resume Design", "Modern CV Templates", "Free Resume Builder", "Cover Letter Generator"],
  authors: [{ name: "Mandhoj Theeng" }],
  creator: "Mandhoj Theeng",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://resumecraft.studio", 
    siteName: "ResumeCraft Studio",
    title: "ResumeCraft Studio | The Architectural Resume Standard",
    description: "Design documents that demand attention. Minimalist, high-contrast, and technically perfect resumes.",
    images: [
      {
        url: "/og-image.png", 
        width: 1200,
        height: 630,
        alt: "ResumeCraft Studio Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ResumeCraft Studio | The Architectural Resume Standard",
    description: "Technically perfect resumes designed for humans and machines.",
    creator: "@yourhandle", 
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0E0E0E]`}
      >
        {children}
      </body>
    </html>
  );
}