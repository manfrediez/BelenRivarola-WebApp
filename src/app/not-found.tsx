import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-24 text-center">
      <h1 className="font-serif text-6xl font-bold text-texto mb-4">404</h1>
      <h2 className="font-serif text-2xl font-bold text-texto mb-4">
        Página no encontrada
      </h2>
      <p className="text-texto-light mb-8 leading-relaxed max-w-md mx-auto">
        La página que estás buscando no existe o fue movida. Te invitamos a
        volver al inicio o ponerte en contacto.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          href="/"
          className="bg-rosa text-white px-8 py-3 rounded-full font-medium hover:bg-rosa-dark transition-colors shadow-lg shadow-rosa/25"
        >
          Volver al inicio
        </Link>
        <Link
          href="/contacto"
          className="border-2 border-rosa text-rosa-dark px-8 py-3 rounded-full font-medium hover:bg-rosa/10 transition-colors"
        >
          Contacto
        </Link>
      </div>
    </div>
  );
}
