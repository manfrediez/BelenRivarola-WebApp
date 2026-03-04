import type { Metadata } from "next";
import Link from "next/link";
import { Brain, Heart, Users, Building2, Monitor } from "lucide-react";
import { BreadcrumbSchema } from "@/components/SEO";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Servicios",
  description:
    "Servicios de psicología integrativa: terapia individual, terapia de pareja y orientación familiar. Modalidad presencial y online. Lic. Belén Rivarola.",
  alternates: {
    canonical: "/servicios",
  },
  openGraph: {
    title: "Servicios | Lic. Belén Rivarola - Psicología Integrativa",
    description:
      "Terapia individual, de pareja y orientación familiar. Enfoque integrativo y personalizado.",
  },
};

const servicios: {
  title: string;
  icon: ReactNode;
  color: "rosa" | "verde" | "lavanda";
  description: string;
  details: string[];
}[] = [
  {
    title: "Terapia Individual",
    icon: <Brain className="w-8 h-8" />,
    color: "rosa",
    description:
      "Sesiones personalizadas para abordar tus necesidades específicas, combinando diferentes técnicas terapéuticas desde un enfoque integrativo.",
    details: [
      "Manejo de ansiedad y estrés",
      "Depresión y estados de ánimo",
      "Desarrollo personal y autoestima",
      "Relaciones interpersonales",
    ],
  },
  {
    title: "Terapia de Pareja",
    icon: <Heart className="w-8 h-8" />,
    color: "verde",
    description:
      "Acompañamiento para que ambos puedan expresarse, mejorar la comunicación y fortalecer su vínculo afectivo.",
    details: [
      "Problemas de comunicación",
      "Resolución de conflictos",
      "Fortalecimiento del vínculo",
      "Proyecto de vida en común",
    ],
  },
  {
    title: "Orientación Familiar",
    icon: <Users className="w-8 h-8" />,
    color: "lavanda",
    description:
      "Apoyo para familias en diferentes etapas y situaciones, trabajando en la dinámica familiar desde una mirada integradora.",
    details: [
      "Crianza y parentalidad",
      "Conflictos familiares",
      "Cambios y transiciones",
      "Comunicación familiar",
    ],
  },
];

const colorBorder = {
  rosa: "border-rosa/30",
  verde: "border-verde/30",
  lavanda: "border-lavanda/30",
};

const colorBg = {
  rosa: "bg-rosa/5",
  verde: "bg-verde/5",
  lavanda: "bg-lavanda/5",
};

const colorDot = {
  rosa: "text-rosa",
  verde: "text-verde",
  lavanda: "text-lavanda",
};

const colorIconBg = {
  rosa: "bg-rosa/15 text-rosa-dark",
  verde: "bg-verde/15 text-verde-dark",
  lavanda: "bg-lavanda/15 text-lavanda-dark",
};

export default function ServiciosPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Inicio", url: "/" },
          { name: "Servicios", url: "/servicios" },
        ]}
      />

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-texto mb-4">
            Servicios
          </h1>
          <p className="text-texto-light max-w-xl mx-auto leading-relaxed">
            Ofrezco diferentes modalidades de atención psicológica, adaptadas a
            tus necesidades y a tu ritmo de vida.
          </p>
        </div>

        <div className="space-y-8">
          {servicios.map((servicio) => (
            <div
              key={servicio.title}
              className={`${colorBg[servicio.color]} ${colorBorder[servicio.color]} border rounded-2xl p-8`}
            >
              <div className="flex items-center gap-4 mb-4">
                <div className={`${colorIconBg[servicio.color]} w-12 h-12 rounded-xl flex items-center justify-center`}>
                  {servicio.icon}
                </div>
                <h2 className="font-serif text-2xl font-bold text-texto">
                  {servicio.title}
                </h2>
              </div>
              <p className="text-texto-light leading-relaxed mb-6">
                {servicio.description}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {servicio.details.map((detail) => (
                  <div key={detail} className="flex items-center gap-2">
                    <span className={`${colorDot[servicio.color]} text-sm`}>
                      ●
                    </span>
                    <span className="text-texto-light text-sm">{detail}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Modalidades */}
        <div className="mt-16 mb-12">
          <h2 className="font-serif text-3xl font-bold text-texto text-center mb-8">
            Modalidades de atención
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-rosa/5 border border-rosa/20 rounded-2xl p-8 text-center">
              <div className="bg-rosa/15 text-rosa-dark w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Building2 className="w-7 h-7" />
              </div>
              <h3 className="font-serif text-xl font-bold text-texto mb-2">Presencial</h3>
              <p className="text-texto-light text-sm leading-relaxed">
                Consultas en consultorio, en un ambiente profesional y acogedor.
                Espacio seguro y confidencial.
              </p>
            </div>
            <div className="bg-verde/5 border border-verde/20 rounded-2xl p-8 text-center">
              <div className="bg-verde/15 text-verde-dark w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Monitor className="w-7 h-7" />
              </div>
              <h3 className="font-serif text-xl font-bold text-texto mb-2">Online</h3>
              <p className="text-texto-light text-sm leading-relaxed">
                Sesiones virtuales por videollamada con flexibilidad horaria,
                comodidad desde tu espacio y la misma calidad de atención.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-texto-light mb-6">
            ¿Tenés dudas sobre qué modalidad es la mejor para vos?
          </p>
          <Link
            href="/turnos"
            className="inline-block bg-rosa text-white px-8 py-3 rounded-full font-medium hover:bg-rosa-dark transition-colors"
          >
            Agendá una consulta inicial
          </Link>
        </div>
      </div>
    </>
  );
}
