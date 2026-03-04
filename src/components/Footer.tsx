import Link from "next/link";
import { CONTACT } from "@/lib/constants";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-rosa/20 mt-20">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <h3 className="font-serif text-xl font-bold text-texto mb-3">
              Lic. Belén Rivarola
            </h3>
            <p className="text-texto-light text-sm leading-relaxed">
              Psicología Integrativa. Acompañamiento terapéutico personalizado.
              Terapia individual, de pareja y orientación familiar.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-texto mb-3">Navegación</h4>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/sobre-mi", label: "Sobre Mí" },
                { href: "/servicios", label: "Servicios" },
                { href: "/blog", label: "Blog" },
                { href: "/turnos", label: "Turnos" },
                { href: "/contacto", label: "Contacto" },
                { href: "/sitemap.xml", label: "Mapa del sitio" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-texto-light hover:text-rosa-dark transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-texto mb-3">Contacto</h4>
            <ul className="space-y-2 text-sm text-texto-light">
              <li>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="hover:text-rosa-dark transition-colors"
                >
                  {CONTACT.email}
                </a>
              </li>
              <li>
                <a
                  href={CONTACT.phoneLink}
                  className="hover:text-rosa-dark transition-colors"
                >
                  {CONTACT.phone}
                </a>
              </li>
              <li>{CONTACT.address}</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-rosa/20 mt-8 pt-8 text-center text-sm text-texto-light">
          <p>
            &copy; {new Date().getFullYear()} Belén Rivarola. Todos los derechos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
