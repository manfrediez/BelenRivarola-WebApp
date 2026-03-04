import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SchemaMarkup } from "@/components/SEO";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://belenrivarola.com"),
  title: {
    default: "Lic. Belén Rivarola - Psicología Integrativa | Terapia Individual, de Pareja y Orientación Familiar",
    template: "%s | Lic. Belén Rivarola - Psicología Integrativa",
  },
  description:
    "Lic. Belén Rivarola - Psicología Integrativa. Terapia individual, de pareja y orientación familiar. Acompañamiento terapéutico personalizado para tu bienestar emocional. Modalidad presencial y online.",
  keywords: [
    "psicóloga",
    "psicología integrativa",
    "terapia",
    "terapia individual",
    "terapia de pareja",
    "orientación familiar",
    "terapia online",
    "salud mental",
    "bienestar emocional",
    "Belén Rivarola",
  ],
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: "https://belenrivarola.com",
    siteName: "Lic. Belén Rivarola - Psicología Integrativa",
    title: "Lic. Belén Rivarola - Psicología Integrativa",
    description:
      "Acompañamiento terapéutico personalizado para tu bienestar emocional. Terapia individual, de pareja y orientación familiar.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Belén Rivarola - Psicóloga",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lic. Belén Rivarola - Psicología Integrativa",
    description:
      "Acompañamiento terapéutico personalizado para tu bienestar emocional. Terapia individual, de pareja y orientación familiar.",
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
    <html lang="es">
      <body
        className={`${dmSans.variable} ${playfair.variable} antialiased`}
      >
        <SchemaMarkup />
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
