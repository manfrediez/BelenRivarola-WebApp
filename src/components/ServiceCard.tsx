import type { ReactNode } from "react";

interface ServiceCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  color: "rosa" | "verde" | "lavanda";
}

const colorMap = {
  rosa: "bg-rosa/10 border-rosa/20",
  verde: "bg-verde/10 border-verde/20",
  lavanda: "bg-lavanda/10 border-lavanda/20",
};

const iconBgMap = {
  rosa: "bg-rosa/20",
  verde: "bg-verde/20",
  lavanda: "bg-lavanda/20",
};

export default function ServiceCard({
  title,
  description,
  icon,
  color,
}: ServiceCardProps) {
  return (
    <div
      className={`${colorMap[color]} border rounded-2xl p-6 hover:shadow-lg transition-shadow`}
    >
      <div
        className={`${iconBgMap[color]} w-12 h-12 rounded-xl flex items-center justify-center text-2xl mb-4`}
      >
        {icon}
      </div>
      <h3 className="font-serif text-xl font-bold text-texto mb-2">{title}</h3>
      <p className="text-texto-light text-sm leading-relaxed">{description}</p>
    </div>
  );
}
