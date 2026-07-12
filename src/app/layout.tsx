import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import CursorLayer from "@/components/CursorLayer";
import ScrollRuler from "@/components/ScrollRuler";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: "StudioCreativ — Site web pro pour artisan & commerçant | Livré en 7 jours",
  description:
    "Artisan, commerçant, indépendant — un site sur mesure, livré en 7 jours, hébergé et optimisé pour Google. Dès 59€/mois, sans agence, sans WordPress.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-ink text-paper font-body">
        <CursorLayer />
        <ScrollRuler />
        {children}
      </body>
    </html>
  );
}
