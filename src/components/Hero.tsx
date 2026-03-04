import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 py-20 md:py-32">
        <div className="max-w-2xl">
          <span className="animate-fade-in-up inline-block bg-verde/15 text-verde-dark text-sm font-medium px-4 py-1.5 rounded-full mb-6">
            Presencial y Online
          </span>
          <h1 className="animate-fade-in-up font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-texto leading-tight mb-6">
            Tu bienestar emocional{" "}
            <span className="text-rosa">es prioridad</span>
          </h1>
          <p className="animate-fade-in-up-delay text-texto-light text-lg md:text-xl leading-relaxed mb-8">
            Soy la Lic. Belén Rivarola, psicóloga integrativa. Ofrezco un
            espacio seguro y profesional para tu desarrollo personal y bienestar
            emocional. Modalidad presencial y online.
          </p>
          <div className="animate-fade-in-up-delay-2 flex flex-col sm:flex-row gap-4">
            <Link
              href="/turnos"
              className="bg-rosa text-white px-8 py-3 rounded-full text-center font-medium hover:bg-rosa-dark transition-colors shadow-lg shadow-rosa/25"
            >
              Reservá tu turno
            </Link>
            <Link
              href="/sobre-mi"
              className="border-2 border-rosa text-rosa-dark px-8 py-3 rounded-full text-center font-medium hover:bg-rosa/10 transition-colors"
            >
              Conocé más
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-10 right-10 w-64 h-64 bg-verde/20 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-10 right-40 w-48 h-48 bg-lavanda/20 rounded-full blur-3xl -z-10" />
      <div className="absolute top-40 right-60 w-32 h-32 bg-rosa/10 rounded-full blur-2xl -z-10" />
    </section>
  );
}
