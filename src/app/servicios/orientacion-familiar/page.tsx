import type { Metadata } from "next";
import Link from "next/link";
import { Users, CheckCircle } from "lucide-react";
import { BreadcrumbSchema, ServiceSchema } from "@/components/SEO";

export const metadata: Metadata = {
  title: "Orientación Familiar",
  description:
    "Orientación familiar con enfoque integrativo. Apoyo para familias en crianza, conflictos, transiciones y comunicación. Lic. Belén Rivarola.",
  keywords: [
    "orientación familiar Buenos Aires",
    "psicóloga familiar CABA",
    "terapia familiar Buenos Aires",
    "psicóloga para familias online",
    "conflictos familiares psicóloga",
    "orientación para padres Buenos Aires",
  ],
  alternates: {
    canonical: "/servicios/orientacion-familiar",
  },
  openGraph: {
    title: "Orientación Familiar | Lic. Belén Rivarola - Psicología Integrativa",
    description:
      "Apoyo para familias en diferentes etapas, trabajando en la dinámica familiar desde una mirada integradora.",
  },
};

const beneficios = [
  "Crianza y parentalidad",
  "Conflictos entre miembros de la familia",
  "Cambios y transiciones familiares",
  "Comunicación familiar",
  "Límites saludables en la familia",
  "Acompañamiento en separaciones",
  "Familias ensambladas",
  "Roles y dinámicas familiares",
];

export default function OrientacionFamiliarPage() {
  return (
    <>
      <ServiceSchema
        name="Orientación Familiar"
        description="Apoyo para familias en diferentes etapas y situaciones, trabajando en la dinámica familiar desde una mirada integradora."
        url="/servicios/orientacion-familiar"
      />
      <BreadcrumbSchema
        items={[
          { name: "Inicio", url: "/" },
          { name: "Servicios", url: "/servicios" },
          { name: "Orientación Familiar", url: "/servicios/orientacion-familiar" },
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="flex items-center gap-4 mb-6">
          <div className="bg-lavanda/15 text-lavanda-dark w-14 h-14 rounded-2xl flex items-center justify-center">
            <Users className="w-7 h-7" />
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-texto">
            Orientación Familiar
          </h1>
        </div>

        <p className="text-texto-light text-lg leading-relaxed mb-8">
          La orientación familiar ofrece un espacio de acompañamiento para familias
          que atraviesan diferentes situaciones y etapas. Trabajamos juntos en mejorar
          la dinámica familiar desde una mirada integradora y respetuosa.
        </p>

        <div className="bg-lavanda/5 border border-lavanda/20 rounded-2xl p-8 mb-8">
          <h2 className="font-serif text-2xl font-bold text-texto mb-6">
            ¿En qué puedo ayudarlos?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {beneficios.map((b) => (
              <div key={b} className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-lavanda-dark shrink-0" />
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
              Las sesiones pueden incluir a toda la familia o a los miembros que
              sea necesario. Se trabaja en mejorar la comunicación, resolver
              conflictos y fortalecer los vínculos familiares.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-2xl font-bold text-texto mb-3">
              ¿Cuándo consultar?
            </h2>
            <p className="text-texto-light leading-relaxed">
              La orientación familiar es útil en momentos de cambio (mudanzas,
              nacimientos, separaciones), conflictos recurrentes, dificultades
              en la crianza, o simplemente cuando la familia necesita herramientas
              para comunicarse mejor.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/turnos"
            className="bg-lavanda text-white px-8 py-3 rounded-full text-center font-medium hover:bg-lavanda-dark transition-colors shadow-lg shadow-lavanda/25"
          >
            Reservá tu turno
          </Link>
          <Link
            href="/contacto"
            className="border-2 border-lavanda text-lavanda-dark px-8 py-3 rounded-full text-center font-medium hover:bg-lavanda/10 transition-colors"
          >
            Hacé tu consulta
          </Link>
        </div>
      </div>
    </>
  );
}
