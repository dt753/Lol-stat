import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { Footer } from "@/components/ui/Footer";
import Link from "next/link";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LoL Stats",
  description: "League of Legends player statistics",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <LanguageProvider>
          {/* Top navigation bar */}
          <header className="bg-gray-950 border-b border-gray-800 sticky top-0 z-50">
            <div className="max-w-5xl mx-auto px-4 h-12 flex items-center justify-between">
              <Link href="/" className="text-white font-bold text-base tracking-tight hover:text-indigo-300 transition-colors">
                LoL Stats
              </Link>
              <LanguageSwitcher />
            </div>
          </header>

          {children}
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
