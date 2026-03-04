"use client";

import { useState, type FormEvent } from "react";
import { Loader2 } from "lucide-react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErrorMessage("");

    const form = e.currentTarget;
    const formData = new FormData(form);
    const data = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      message: formData.get("message") as string,
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => null);
        throw new Error(body?.error || "Error al enviar el mensaje.");
      }

      setStatus("sent");
    } catch (err) {
      setStatus("error");
      setErrorMessage(
        err instanceof Error ? err.message : "Error al enviar el mensaje. Intentá de nuevo."
      );
    }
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
      {status === "error" && (
        <p className="text-red-600 text-sm">{errorMessage}</p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="bg-rosa text-white px-8 py-3 rounded-full font-medium hover:bg-rosa-dark transition-colors disabled:opacity-50 w-full sm:w-auto flex items-center justify-center gap-2"
      >
        {status === "sending" ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            Enviando...
          </>
        ) : (
          "Enviar mensaje"
        )}
      </button>
    </form>
  );
}
