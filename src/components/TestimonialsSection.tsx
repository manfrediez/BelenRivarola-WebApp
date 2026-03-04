import { testimonials } from "@/lib/testimonials";
import { Star, Quote } from "lucide-react";

export default function TestimonialsSection() {
  return (
    <section className="bg-white">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="font-serif text-3xl font-bold text-texto text-center mb-4">
          Lo que dicen quienes confiaron en mí
        </h2>
        <p className="text-texto-light text-center max-w-xl mx-auto mb-12">
          Cada proceso es único, pero el compromiso con tu bienestar es siempre el
          mismo.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="bg-cream border border-rosa/10 rounded-2xl p-6 flex flex-col"
            >
              <Quote className="w-8 h-8 text-rosa/30 mb-3" />
              <p className="text-texto-light text-sm leading-relaxed flex-1 mb-4">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-texto text-sm">{t.initials}</p>
                  <p className="text-texto-light text-xs">{t.service}</p>
                </div>
                <div className="flex gap-0.5">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star
                      key={j}
                      className="w-4 h-4 fill-rosa text-rosa"
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
