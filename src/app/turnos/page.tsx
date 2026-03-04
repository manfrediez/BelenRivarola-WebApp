import type { Metadata } from "next";
import CalendlyEmbed from "@/components/CalendlyEmbed";
import { BreadcrumbSchema } from "@/components/SEO";

export const metadata: Metadata = {
  title: "Turnos",
  description:
    "Reservá tu turno online con la psicóloga Belén Rivarola. Primera consulta para conocernos y evaluar cómo puedo ayudarte.",
  alternates: {
    canonical: "/turnos",
  },
  openGraph: {
    title: "Turnos | Belén Rivarola - Psicóloga",
    description: "Reservá tu turno online de manera simple y rápida.",
  },
};

export default function TurnosPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Inicio", url: "/" },
          { name: "Turnos", url: "/turnos" },
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-texto mb-4">
            Reservá tu turno
          </h1>
          <p className="text-texto-light max-w-xl mx-auto leading-relaxed">
            Elegí el día y horario que te quede más cómodo. La primera consulta
            es un espacio para conocernos y evaluar juntos cómo puedo
            acompañarte.
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-rosa/20 p-4 shadow-sm">
          <CalendlyEmbed />
        </div>

        <div className="mt-12 bg-verde/10 border border-verde/20 rounded-2xl p-8">
          <h2 className="font-serif text-xl font-bold text-texto mb-4">
            ¿Cómo es la primera consulta?
          </h2>
          <ul className="space-y-3 text-texto-light">
            <li className="flex items-start gap-3">
              <span className="text-verde mt-0.5">✓</span>
              <span>
                Es un espacio para que me cuentes qué te trae a terapia y qué
                esperás del proceso.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-verde mt-0.5">✓</span>
              <span>
                Evaluamos juntos los objetivos terapéuticos y la modalidad que
                mejor se adapte a vos.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-verde mt-0.5">✓</span>
              <span>
                Es completamente confidencial y sin compromiso de continuar.
              </span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-verde mt-0.5">✓</span>
              <span>Duración aproximada: 50 minutos.</span>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
}
