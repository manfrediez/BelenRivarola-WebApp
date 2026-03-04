import type { Metadata } from "next";
import Link from "next/link";
import { BreadcrumbSchema, PsychologistSchema } from "@/components/SEO";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Sobre Mí",
  description:
    "Conocé a la Lic. Belén Rivarola, psicóloga integrativa. Enfoque personalizado, visión holística y herramientas prácticas para tu bienestar.",
  alternates: {
    canonical: "/sobre-mi",
  },
  openGraph: {
    title: "Sobre Mí | Lic. Belén Rivarola - Psicología Integrativa",
    description:
      "Conocé a la Lic. Belén Rivarola, psicóloga integrativa. Enfoque personalizado y visión holística.",
  },
};

export default function SobreMiPage() {
  return (
    <>
      <PsychologistSchema />
      <BreadcrumbSchema
        items={[
          { name: "Inicio", url: "/" },
          { name: "Sobre Mí", url: "/sobre-mi" },
        ]}
      />

      <div className="max-w-4xl mx-auto px-4 py-16">
        <h1 className="font-serif text-4xl md:text-5xl font-bold text-texto mb-8">
          Sobre mí
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Photo placeholder */}
          <div className="md:col-span-1">
            <div className="bg-lavanda/20 rounded-2xl aspect-[3/4] flex items-center justify-center">
              <span className="text-texto-light text-sm">Foto profesional</span>
            </div>
          </div>

          {/* Bio */}
          <div className="md:col-span-2 space-y-6">
            <ScrollReveal>
              <div>
                <h2 className="font-serif text-2xl font-bold text-texto mb-3">
                  Hola, soy Belén
                </h2>
                <p className="text-texto-light leading-relaxed">
                  Soy Licenciada en Psicología con especialización en Psicología
                  Integrativa. Mi objetivo es brindarte un espacio seguro y
                  profesional donde puedas trabajar en tu bienestar emocional y
                  desarrollo personal, con un abordaje que considera todos los
                  aspectos de tu vida: emocional, mental, físico y social.
                </p>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div>
                <h2 className="font-serif text-2xl font-bold text-texto mb-3">
                  ¿Por qué Psicología Integrativa?
                </h2>
                <div className="space-y-4">
                  <div className="bg-rosa/5 border border-rosa/20 rounded-xl p-4">
                    <h3 className="font-semibold text-texto mb-1">Enfoque Personalizado</h3>
                    <p className="text-texto-light text-sm leading-relaxed">
                      Adapto el tratamiento a tus necesidades específicas, combinando
                      diferentes técnicas terapéuticas para encontrar lo que mejor
                      funcione para vos.
                    </p>
                  </div>
                  <div className="bg-verde/5 border border-verde/20 rounded-xl p-4">
                    <h3 className="font-semibold text-texto mb-1">Visión Holística</h3>
                    <p className="text-texto-light text-sm leading-relaxed">
                      Un abordaje que considera todos los aspectos de tu vida:
                      emocional, mental, físico y social, para un bienestar integral.
                    </p>
                  </div>
                  <div className="bg-lavanda/5 border border-lavanda/20 rounded-xl p-4">
                    <h3 className="font-semibold text-texto mb-1">Herramientas Prácticas</h3>
                    <p className="text-texto-light text-sm leading-relaxed">
                      Desarrollo de recursos y estrategias concretas para que puedas
                      gestionar mejor tu bienestar emocional en el día a día.
                    </p>
                  </div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal>
              <div>
                <h2 className="font-serif text-2xl font-bold text-texto mb-3">
                  Modalidades de atención
                </h2>
                <ul className="space-y-3 text-texto-light">
                  <li className="flex items-start gap-3">
                    <span className="text-rosa mt-1">●</span>
                    <span>
                      <strong>Presencial:</strong> Consultas en consultorio, en un
                      ambiente profesional y acogedor.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-verde mt-1">●</span>
                    <span>
                      <strong>Online:</strong> Sesiones virtuales por videollamada,
                      con la misma calidad de atención y flexibilidad horaria.
                    </span>
                  </li>
                </ul>
              </div>
            </ScrollReveal>

            <div className="pt-4">
              <Link
                href="/turnos"
                className="inline-block bg-rosa text-white px-8 py-3 rounded-full font-medium hover:bg-rosa-dark transition-colors"
              >
                Reservá tu turno
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
