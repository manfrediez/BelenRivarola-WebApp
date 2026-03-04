"use client";

import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");

    // Placeholder: replace with actual form submission (e.g., API route, Formspree, etc.)
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <div className="bg-verde/10 border border-verde/30 rounded-2xl p-8 text-center">
        <p className="text-verde-dark font-medium text-lg">
          ¡Mensaje enviado correctamente!
        </p>
        <p className="text-texto-light mt-2">
          Te responderé a la brevedad. Gracias por comunicarte.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-texto mb-1">
          Nombre
        </label>
        <input
          type="text"
          id="name"
          name="name"
          required
          className="w-full px-4 py-3 rounded-xl border border-rosa/20 bg-white focus:outline-none focus:ring-2 focus:ring-rosa/40 transition"
          placeholder="Tu nombre"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-texto mb-1">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          className="w-full px-4 py-3 rounded-xl border border-rosa/20 bg-white focus:outline-none focus:ring-2 focus:ring-rosa/40 transition"
          placeholder="tu@email.com"
        />
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-texto mb-1">
          Mensaje
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full px-4 py-3 rounded-xl border border-rosa/20 bg-white focus:outline-none focus:ring-2 focus:ring-rosa/40 transition resize-none"
          placeholder="Contame en qué puedo ayudarte..."
        />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="bg-rosa text-white px-8 py-3 rounded-full font-medium hover:bg-rosa-dark transition-colors disabled:opacity-50 w-full sm:w-auto"
      >
        {status === "sending" ? "Enviando..." : "Enviar mensaje"}
      </button>
    </form>
  );
}
