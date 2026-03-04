import Link from "next/link";
import { Brain, Heart, Users } from "lucide-react";
import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import BlogCard from "@/components/BlogCard";
import ScrollReveal from "@/components/ScrollReveal";
import TestimonialsSection from "@/components/TestimonialsSection";
import HowToStartSection from "@/components/HowToStartSection";
import FAQSection from "@/components/FAQSection";
import { getAllPosts } from "@/lib/blog";

const services = [
  {
    title: "Terapia Individual",
    description:
      "Sesiones personalizadas para abordar ansiedad, estrés, depresión, autoestima y desarrollo personal con un enfoque integrativo.",
    icon: <Brain className="w-6 h-6" />,
    color: "rosa" as const,
  },
  {
    title: "Terapia de Pareja",
    description:
      "Acompañamiento para mejorar la comunicación, resolver conflictos y fortalecer el vínculo afectivo entre ambos.",
    icon: <Heart className="w-6 h-6" />,
    color: "verde" as const,
  },
  {
    title: "Orientación Familiar",
    description:
      "Apoyo para familias en distintas etapas: crianza, conflictos familiares, cambios, transiciones y comunicación.",
    icon: <Users className="w-6 h-6" />,
    color: "lavanda" as const,
  },
];

export default function Home() {
  const recentPosts = getAllPosts().slice(0, 3);

  return (
    <>
      <Hero />

      {/* Servicios destacados */}
      <ScrollReveal>
        <section className="max-w-6xl mx-auto px-4 py-16">
          <h2 className="font-serif text-3xl font-bold text-texto text-center mb-4">
            ¿Cómo puedo ayudarte?
          </h2>
          <p className="text-texto-light text-center max-w-xl mx-auto mb-12">
            Desde la psicología integrativa, combino diferentes técnicas
            terapéuticas adaptadas a tus necesidades para acompañarte en tu proceso.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {services.map((service) => (
              <ServiceCard key={service.title} {...service} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link
              href="/servicios"
              className="text-rosa-dark font-medium hover:text-rosa transition-colors"
            >
              Ver todos los servicios &rarr;
            </Link>
          </div>
        </section>
      </ScrollReveal>

      {/* Cómo empezar */}
      <ScrollReveal>
        <HowToStartSection />
      </ScrollReveal>

      {/* Sobre mí resumido */}
      <ScrollReveal>
        <section className="bg-white">
          <div className="max-w-6xl mx-auto px-4 py-16">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-serif text-3xl font-bold text-texto mb-6">
                Sobre mí
              </h2>
              <div className="w-24 h-24 bg-lavanda/20 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-4xl">👩‍⚕️</span>
              </div>
              <p className="text-texto-light leading-relaxed mb-6">
                Soy la Lic. Belén Rivarola, psicóloga integrativa. Ofrezco un
                espacio seguro y profesional donde, con una visión holística que
                considera todos los aspectos de tu vida, trabajamos juntos en tu
                bienestar emocional y desarrollo personal.
              </p>
              <Link
                href="/sobre-mi"
                className="text-rosa-dark font-medium hover:text-rosa transition-colors"
              >
                Conocé más sobre mí &rarr;
              </Link>
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Testimonios */}
      <ScrollReveal>
        <TestimonialsSection />
      </ScrollReveal>

      {/* Blog */}
      {recentPosts.length > 0 && (
        <ScrollReveal>
          <section className="max-w-6xl mx-auto px-4 py-16">
            <h2 className="font-serif text-3xl font-bold text-texto text-center mb-4">
              Últimos artículos
            </h2>
            <p className="text-texto-light text-center max-w-xl mx-auto mb-12">
              Recursos y reflexiones para acompañarte en tu camino de bienestar
              emocional.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recentPosts.map((post) => (
                <BlogCard key={post.slug} post={post} />
              ))}
            </div>
            <div className="text-center mt-8">
              <Link
                href="/blog"
                className="text-rosa-dark font-medium hover:text-rosa transition-colors"
              >
                Ver todos los artículos &rarr;
              </Link>
            </div>
          </section>
        </ScrollReveal>
      )}

      {/* FAQ */}
      <ScrollReveal>
        <FAQSection />
      </ScrollReveal>

      {/* CTA final */}
      <ScrollReveal>
        <section className="bg-rosa/10">
          <div className="max-w-3xl mx-auto px-4 py-16 text-center">
            <h2 className="font-serif text-3xl font-bold text-texto mb-4">
              ¿Listo para dar el primer paso?
            </h2>
            <p className="text-texto-light mb-8 leading-relaxed">
              Dar el primer paso es lo más importante. Te invito a reservar una
              consulta inicial para que podamos conocernos y evaluar juntos cómo
              puedo acompañarte.
            </p>
            <Link
              href="/turnos"
              className="inline-block bg-rosa text-white px-8 py-3 rounded-full font-medium hover:bg-rosa-dark transition-colors shadow-lg shadow-rosa/25"
            >
              Reservá tu turno
            </Link>
          </div>
        </section>
      </ScrollReveal>
    </>
  );
}
