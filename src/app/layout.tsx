import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Thomas Sander Learning — AI Act",
  description: "Den EU AI Act verstehen. 8 Module, Quiz, digitales Zertifikat. Kostenlos und ohne Anmeldung.",
  openGraph: {
    title: "Thomas Sander Learning — AI Act",
    description: "Den EU AI Act verstehen. 8 Module, Quiz, digitales Zertifikat.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-white text-zinc-900 antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
