import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const geist = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "StructDrawHub — Structural Design & Drawing Learning Hub",
  description:
    "Learn structural design and drawing with in-depth articles, worked examples, video tutorials, drawing gallery, and downloadable resources. Covers RCC, steel, foundations, and more.",
  keywords: ["structural design", "RCC design", "steel design", "IS 456", "IS 800", "structural drawings", "civil engineering"],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-[#f8fafc]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
