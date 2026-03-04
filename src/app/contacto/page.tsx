import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { BreadcrumbSchema } from "@/components/SEO";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contactá a Belén Rivarola, psicóloga. Enviá tu consulta o pedí más información sobre turnos y modalidades de atención.",
  openGraph: {
    title: "Contacto | Belén Rivarola - Psicóloga",
    description: "Enviá tu consulta o pedí más información.",
  },
};

export default function ContactoPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Inicio", url: "/" },
          { name: "Contacto", url: "/contacto" },
        ]}
      />

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-texto mb-4">
            Contacto
          </h1>
          <p className="text-texto-light max-w-xl mx-auto leading-relaxed">
            ¿Tenés alguna duda o consulta? Escribime y te respondo a la
            brevedad.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Form */}
          <div>
            <h2 className="font-serif text-2xl font-bold text-texto mb-6">
              Enviame un mensaje
            </h2>
            <ContactForm />
          </div>

          {/* Contact info */}
          <div>
            <h2 className="font-serif text-2xl font-bold text-texto mb-6">
              Datos de contacto
            </h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-rosa/10 rounded-xl flex items-center justify-center shrink-0">
                  <span>📧</span>
                </div>
                <div>
                  <h3 className="font-medium text-texto">Email</h3>
                  <a
                    href="mailto:belenrivarola622@hotmail.com"
                    className="text-texto-light hover:text-rosa-dark transition-colors text-sm"
                  >
                    belenrivarola622@hotmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-verde/10 rounded-xl flex items-center justify-center shrink-0">
                  <span>📱</span>
                </div>
                <div>
                  <h3 className="font-medium text-texto">Teléfono</h3>
                  <a
                    href="tel:+5491100000000"
                    className="text-texto-light hover:text-rosa-dark transition-colors text-sm"
                  >
                    +54 9 11 0000-0000
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-lavanda/10 rounded-xl flex items-center justify-center shrink-0">
                  <span>📍</span>
                </div>
                <div>
                  <h3 className="font-medium text-texto">Ubicación</h3>
                  <p className="text-texto-light text-sm">
                    CABA, Buenos Aires, Argentina
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-rosa/10 rounded-xl flex items-center justify-center shrink-0">
                  <span>🕐</span>
                </div>
                <div>
                  <h3 className="font-medium text-texto">Horarios</h3>
                  <p className="text-texto-light text-sm">
                    Lunes a Viernes de 9:00 a 20:00
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
