import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import { BreadcrumbSchema } from "@/components/SEO";
import { CONTACT } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Contactá a Belén Rivarola, psicóloga. Enviá tu consulta o pedí más información sobre turnos y modalidades de atención.",
  alternates: {
    canonical: "/contacto",
  },
  openGraph: {
    title: "Contacto | Belén Rivarola - Psicóloga",
    description: "Enviá tu consulta o pedí más información.",
  },
};

const contactInfo = [
  {
    icon: <Mail className="w-5 h-5" />,
    label: "Email",
    value: CONTACT.email,
    href: `mailto:${CONTACT.email}`,
    color: "bg-rosa/10 text-rosa-dark",
  },
  {
    icon: <Phone className="w-5 h-5" />,
    label: "Teléfono",
    value: CONTACT.phone,
    href: CONTACT.phoneLink,
    color: "bg-verde/10 text-verde-dark",
  },
  {
    icon: <MapPin className="w-5 h-5" />,
    label: "Ubicación",
    value: CONTACT.address,
    href: null,
    color: "bg-lavanda/10 text-lavanda-dark",
  },
  {
    icon: <Clock className="w-5 h-5" />,
    label: "Horarios",
    value: CONTACT.hours,
    href: null,
    color: "bg-rosa/10 text-rosa-dark",
  },
];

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
              {contactInfo.map((item) => (
                <div key={item.label} className="flex items-start gap-4">
                  <div
                    className={`${item.color} w-10 h-10 rounded-xl flex items-center justify-center shrink-0`}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-medium text-texto">{item.label}</h3>
                    {item.href ? (
                      <a
                        href={item.href}
                        className="text-texto-light hover:text-rosa-dark transition-colors text-sm"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="text-texto-light text-sm">{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
