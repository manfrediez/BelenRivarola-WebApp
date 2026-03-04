import type { Metadata } from "next";
import Link from "next/link";
import { Heart, CheckCircle } from "lucide-react";
import { BreadcrumbSchema, ServiceSchema } from "@/components/SEO";

export const metadata: Metadata = {
  title: "Terapia de Pareja",
  description:
    "Terapia de pareja con enfoque integrativo. Mejorá la comunicación, resolvé conflictos y fortalecé el vínculo. Lic. Belén Rivarola.",
  keywords: [
    "terapia de pareja CABA",
    "terapia de pareja Buenos Aires",
    "problemas de comunicación pareja",
    "psicóloga de pareja online",
    "terapia vincular Buenos Aires",
    "conflictos de pareja psicóloga",
  ],
  alternates: {
    canonical: "/servicios/terapia-de-pareja",
  },
  openGraph: {
    title: "Terapia de Pareja | Lic. Belén Rivarola - Psicología Integrativa",
    description:
      "Acompañamiento para mejorar la comunicación y fortalecer el vínculo afectivo.",
  },
};

const beneficios = [
  "Problemas de comunicación",
  "Resolución de conflictos recurrentes",
  "Fortalecimiento del vínculo afectivo",
  "Proyecto de vida en común",
  "Crisis de pareja",
  "Celos y confianza",
  "Convivencia y roles",
  "Reconexión emocional",
];

export default function TerapiaDeParejaPage() {
  return (
    <>
      <ServiceSchema
        name="Terapia de Pareja"
        description="Acompañamiento para mejorar la comunicación, resolver conflictos y fortalecer el vínculo afectivo."
        url="/servicios/terapia-de-pareja"
      />
      <BreadcrumbSchema
        items={[
          { name: "Inicio", url: "/" },
          { name: "Servicios", url: "/servicios" },
          { name: "Terapia de Pareja", url: "/servicios/terapia-de-pareja" },
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="flex items-center gap-4 mb-6">
          <div className="bg-verde/15 text-verde-dark w-14 h-14 rounded-2xl flex items-center justify-center">
            <Heart className="w-7 h-7" />
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-texto">
            Terapia de Pareja
          </h1>
        </div>

        <p className="text-texto-light text-lg leading-relaxed mb-8">
          La terapia de pareja es un espacio para que ambos puedan expresarse,
          ser escuchados y trabajar juntos en mejorar su relación. El objetivo es
          fortalecer la comunicación y el vínculo afectivo.
        </p>

        <div className="bg-verde/5 border border-verde/20 rounded-2xl p-8 mb-8">
          <h2 className="font-serif text-2xl font-bold text-texto mb-6">
            ¿En qué puedo ayudarlos?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {beneficios.map((b) => (
              <div key={b} className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-verde-dark shrink-0" />
                <span className="text-texto-light text-sm">{b}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6 mb-8">
          <div>
            <h2 className="font-serif text-2xl font-bold text-texto mb-3">
              ¿Cómo funciona?
            </h2>
            <p className="text-texto-light leading-relaxed">
              Las sesiones de pareja duran aproximadamente 60 minutos. Se trabaja
              con ambos integrantes presentes, en un espacio neutral y profesional
              donde cada uno puede expresarse libremente.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-2xl font-bold text-texto mb-3">
              ¿Cuándo consultar?
            </h2>
            <p className="text-texto-light leading-relaxed">
              No es necesario esperar a que la relación esté en crisis. La terapia
              de pareja también es útil como herramienta preventiva, para mejorar
              aspectos de la comunicación y fortalecer el vínculo antes de que los
              problemas escalen.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/turnos"
            className="bg-verde text-white px-8 py-3 rounded-full text-center font-medium hover:bg-verde-dark transition-colors shadow-lg shadow-verde/25"
          >
            Reservá tu turno
          </Link>
          <Link
            href="/contacto"
            className="border-2 border-verde text-verde-dark px-8 py-3 rounded-full text-center font-medium hover:bg-verde/10 transition-colors"
          >
            Hacé tu consulta
          </Link>
        </div>
      </div>
    </>
  );
}
