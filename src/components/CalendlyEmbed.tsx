"use client";

import { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

interface CalendlyEmbedProps {
  url?: string;
}

export default function CalendlyEmbed({
  url = "https://calendly.com/belenrivarola",
}: CalendlyEmbedProps) {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://assets.calendly.com/assets/external/widget.js";
    script.async = true;
    script.onload = () => setLoading(false);
    document.body.appendChild(script);

    const timer = setTimeout(() => setLoading(false), 5000);

    return () => {
      clearTimeout(timer);
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className="relative">
      {loading && (
        <div className="absolute inset-0 flex items-center justify-center bg-cream rounded-2xl z-10">
          <div className="flex flex-col items-center gap-3">
            <Loader2 className="w-8 h-8 text-rosa animate-spin" />
            <p className="text-texto-light text-sm">Cargando calendario...</p>
          </div>
        </div>
      )}
      <div
        className="calendly-inline-widget"
        data-url={url}
        style={{ minWidth: "320px", height: "700px" }}
      />
    </div>
  );
}
