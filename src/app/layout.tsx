import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "AI Literacy Academy",
  description: "Drei Kurse über KI — AI Act, Prompt Engineering, KI-Agenten. Quiz, digitales Zertifikat. Kostenlos und ohne Anmeldung.",
  openGraph: {
    title: "AI Literacy Academy",
    description: "Drei Kurse über KI — AI Act, Prompt Engineering, KI-Agenten. Quiz und digitales Zertifikat.",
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
