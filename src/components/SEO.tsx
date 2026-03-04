export function SchemaMarkup() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    name: "Lic. Belén Rivarola - Psicología Integrativa",
    description:
      "Psicóloga integrativa. Terapia individual, de pareja y orientación familiar. Acompañamiento terapéutico personalizado para tu bienestar emocional.",
    url: "https://belenrivarola.com",
    telephone: "+54 9 11 0000-0000",
    email: "belenrivarola622@hotmail.com",
    address: {
      "@type": "PostalAddress",
      addressLocality: "CABA, Buenos Aires",
      addressCountry: "AR",
    },
    medicalSpecialty: "Psychiatric",
    priceRange: "$$",
    openingHours: "Mo-Fr 09:00-20:00",
    sameAs: [],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BlogPostSchema({
  title,
  description,
  date,
  slug,
  image,
}: {
  title: string;
  description: string;
  date: string;
  slug: string;
  image?: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    datePublished: date,
    author: {
      "@type": "Person",
      name: "Belén Rivarola",
      jobTitle: "Psicóloga",
    },
    publisher: {
      "@type": "Organization",
      name: "Belén Rivarola - Psicóloga",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://belenrivarola.com/blog/${slug}`,
    },
    ...(image && { image }),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function BreadcrumbSchema({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `https://belenrivarola.com${item.url}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
