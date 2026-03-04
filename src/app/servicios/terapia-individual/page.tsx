import type { Metadata } from "next";
import Link from "next/link";
import { Brain, CheckCircle } from "lucide-react";
import { BreadcrumbSchema, ServiceSchema } from "@/components/SEO";

export const metadata: Metadata = {
  title: "Terapia Individual",
  description:
    "Terapia individual con enfoque integrativo. Sesiones personalizadas para ansiedad, estrés, depresión, autoestima y desarrollo personal. Lic. Belén Rivarola.",
  keywords: [
    "terapia individual Buenos Aires",
    "psicóloga para ansiedad",
    "terapia para depresión CABA",
    "psicóloga integrativa Buenos Aires",
    "terapia individual online Argentina",
    "sesiones de psicología individual",
  ],
  alternates: {
    canonical: "/servicios/terapia-individual",
  },
  openGraph: {
    title: "Terapia Individual | Lic. Belén Rivarola - Psicología Integrativa",
    description:
      "Sesiones personalizadas para tu bienestar emocional con un enfoque integrativo.",
  },
};

const beneficios = [
  "Manejo de ansiedad y estrés",
  "Depresión y estados de ánimo",
  "Desarrollo personal y autoestima",
  "Relaciones interpersonales",
  "Duelos y pérdidas",
  "Toma de decisiones y cambios de vida",
  "Autoconocimiento y crecimiento personal",
  "Regulación emocional",
];

export default function TerapiaIndividualPage() {
  return (
    <>
      <ServiceSchema
        name="Terapia Individual"
        description="Sesiones personalizadas para abordar ansiedad, estrés, depresión, autoestima y desarrollo personal con un enfoque integrativo."
        url="/servicios/terapia-individual"
      />
      <BreadcrumbSchema
        items={[
          { name: "Inicio", url: "/" },
          { name: "Servicios", url: "/servicios" },
          { name: "Terapia Individual", url: "/servicios/terapia-individual" },
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="flex items-center gap-4 mb-6">
          <div className="bg-rosa/15 text-rosa-dark w-14 h-14 rounded-2xl flex items-center justify-center">
            <Brain className="w-7 h-7" />
          </div>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-texto">
            Terapia Individual
          </h1>
        </div>

        <p className="text-texto-light text-lg leading-relaxed mb-8">
          La terapia individual es un espacio personal y confidencial donde trabajamos
          juntos en tus objetivos de bienestar. Desde un enfoque integrativo, combino
          diferentes técnicas terapéuticas adaptadas a tus necesidades específicas.
        </p>

        <div className="bg-rosa/5 border border-rosa/20 rounded-2xl p-8 mb-8">
          <h2 className="font-serif text-2xl font-bold text-texto mb-6">
            ¿En qué puedo ayudarte?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {beneficios.map((b) => (
              <div key={b} className="flex items-center gap-3">
                <CheckCircle className="w-5 h-5 text-rosa-dark shrink-0" />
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
              Las sesiones tienen una duración de 50 minutos y se realizan con una
              frecuencia semanal. El tratamiento se adapta a tu ritmo y objetivos.
              Podés elegir entre modalidad presencial u online.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-2xl font-bold text-texto mb-3">
              Enfoque integrativo
            </h2>
            <p className="text-texto-light leading-relaxed">
              Trabajo con un enfoque integrativo que combina herramientas de diferentes
              corrientes psicológicas — cognitivo-conductual, humanista, sistémica — para
              ofrecerte un abordaje completo y personalizado.
            </p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/turnos"
            className="bg-rosa text-white px-8 py-3 rounded-full text-center font-medium hover:bg-rosa-dark transition-colors shadow-lg shadow-rosa/25"
          >
            Reservá tu turno
          </Link>
          <Link
            href="/contacto"
            className="border-2 border-rosa text-rosa-dark px-8 py-3 rounded-full text-center font-medium hover:bg-rosa/10 transition-colors"
          >
            Hacé tu consulta
          </Link>
        </div>
      </div>
    </>
  );
}
