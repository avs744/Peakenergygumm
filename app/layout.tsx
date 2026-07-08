import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "PEAK Energy Gum | Instant Focus & Energy",
  description: "Bypass the digestive system. Get clean energy through sublingual absorption in minutes, not hours.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${outfit.variable} font-sans antialiased bg-[#050505] text-white`}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
