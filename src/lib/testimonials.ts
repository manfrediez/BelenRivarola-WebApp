export interface Testimonial {
  initials: string;
  text: string;
  service: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    initials: "M.L.",
    text: "Belén me ayudó a encontrar herramientas para manejar mi ansiedad. El espacio que genera es muy cálido y profesional. La recomiendo muchísimo.",
    service: "Terapia Individual",
    rating: 5,
  },
  {
    initials: "C.R.",
    text: "Gracias a la terapia de pareja pudimos mejorar nuestra comunicación y resolver conflictos que veníamos arrastrando. Estamos muy agradecidos.",
    service: "Terapia de Pareja",
    rating: 5,
  },
  {
    initials: "A.G.",
    text: "La orientación familiar nos dio las herramientas que necesitábamos para atravesar un momento difícil. Belén tiene una mirada muy integradora.",
    service: "Orientación Familiar",
    rating: 5,
  },
  {
    initials: "S.P.",
    text: "Empecé terapia online con muchas dudas, pero la experiencia fue excelente. Me sentí acompañada desde el primer momento.",
    service: "Terapia Individual",
    rating: 5,
  },
  {
    initials: "D.F.",
    text: "Después de años postergándolo, di el paso. Fue la mejor decisión. Belén es una profesional increíble con un enfoque muy humano.",
    service: "Terapia Individual",
    rating: 5,
  },
  {
    initials: "L.M.",
    text: "La terapia integrativa me ayudó a ver las cosas desde otra perspectiva. Siento que tengo más recursos para enfrentar el día a día.",
    service: "Terapia Individual",
    rating: 5,
  },
];
