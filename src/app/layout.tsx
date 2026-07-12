import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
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

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "StudioCreativ",
  founder: "Mesut Kircil",
  description:
    "Création de sites web professionnels pour artisans et commerçants, livrés en 7 jours, hébergement et SEO inclus.",
  url: "https://studiocreativ.fr",
  email: "studiocreativmk@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rue des Records",
    postalCode: "59650",
    addressLocality: "Villeneuve-d'Ascq",
    addressCountry: "FR",
  },
  areaServed: "FR",
  priceRange: "€€",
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
