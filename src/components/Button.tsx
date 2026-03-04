import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "primary" | "secondary" | "outline";

interface ButtonProps {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
}

const variantClasses: Record<Variant, string> = {
  primary:
    "bg-rosa text-white hover:bg-rosa-dark shadow-lg shadow-rosa/25",
  secondary:
    "bg-verde text-white hover:bg-verde-dark shadow-lg shadow-verde/25",
  outline:
    "border-2 border-rosa text-rosa-dark hover:bg-rosa/10",
};

export default function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-block px-8 py-3 rounded-full font-medium text-center transition-colors ${variantClasses[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
