import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { SchemaMarkup, FAQSchema, ReviewSchema, WebSiteSchema } from "@/components/SEO";
import { GoogleAnalytics } from "@next/third-parties/google";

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
    "psicóloga Buenos Aires",
    "psicóloga CABA",
    "psicóloga online Argentina",
    "psicóloga integrativa",
    "psicología integrativa",
    "terapia",
    "terapia individual",
    "terapia de pareja",
    "terapia de pareja Buenos Aires",
    "terapia online Argentina",
    "orientación familiar",
    "terapia online",
    "salud mental",
    "bienestar emocional",
    "Belén Rivarola",
  ],
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.json",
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

const gaId = process.env.NEXT_PUBLIC_GA_ID;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-AR">
      <body
        className={`${dmSans.variable} ${playfair.variable} antialiased`}
      >
        <SchemaMarkup />
        <FAQSchema />
        <ReviewSchema />
        <WebSiteSchema />
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppButton />
        {gaId && <GoogleAnalytics gaId={gaId} />}
      </body>
    </html>
  );
}
