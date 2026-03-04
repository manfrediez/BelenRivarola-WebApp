import { CalendarCheck, MessageCircle, ClipboardList, Sparkles } from "lucide-react";
import Link from "next/link";

const steps = [
  {
    icon: <CalendarCheck className="w-6 h-6" />,
    title: "Agendá tu consulta",
    description: "Reservá tu primera sesión online o presencial desde la web.",
    color: "bg-rosa/10 text-rosa-dark",
  },
  {
    icon: <MessageCircle className="w-6 h-6" />,
    title: "Primera sesión",
    description: "Nos conocemos, hablamos de lo que te trae y definimos objetivos.",
    color: "bg-verde/10 text-verde-dark",
  },
  {
    icon: <ClipboardList className="w-6 h-6" />,
    title: "Plan terapéutico",
    description: "Diseñamos juntos un plan personalizado adaptado a tus necesidades.",
    color: "bg-lavanda/10 text-lavanda-dark",
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: "Tu proceso",
    description: "Avanzamos a tu ritmo con herramientas concretas para tu bienestar.",
    color: "bg-rosa/10 text-rosa-dark",
  },
];

export default function HowToStartSection() {
  return (
    <section className="bg-white">
      <div className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="font-serif text-3xl font-bold text-texto text-center mb-4">
          ¿Cómo empezar?
        </h2>
        <p className="text-texto-light text-center max-w-xl mx-auto mb-12">
          Dar el primer paso es lo más importante. Así es el proceso:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <div key={i} className="text-center">
              <div className="relative mb-4">
                <div
                  className={`${step.color} w-14 h-14 rounded-2xl flex items-center justify-center mx-auto`}
                >
                  {step.icon}
                </div>
                <span className="absolute -top-2 -right-2 w-7 h-7 bg-rosa text-white text-xs font-bold rounded-full flex items-center justify-center mx-auto sm:right-auto sm:left-1/2 sm:translate-x-4">
                  {i + 1}
                </span>
              </div>
              <h3 className="font-serif text-lg font-bold text-texto mb-2">
                {step.title}
              </h3>
              <p className="text-texto-light text-sm leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
        <div className="text-center mt-10">
          <Link
            href="/turnos"
            className="inline-block bg-rosa text-white px-8 py-3 rounded-full font-medium hover:bg-rosa-dark transition-colors shadow-lg shadow-rosa/25"
          >
            Reservá tu primera sesión
          </Link>
        </div>
      </div>
    </section>
  );
}
