import { CONTACT } from "@/lib/constants";
import { faqs } from "@/lib/faq";
import { testimonials } from "@/lib/testimonials";

export function SchemaMarkup() {
  const schema = {
    "@context": "https://schema.org",
    "@type": ["MedicalBusiness", "ProfessionalService"],
    name: CONTACT.siteName,
    description:
      "Psicóloga integrativa. Terapia individual, de pareja y orientación familiar. Acompañamiento terapéutico personalizado para tu bienestar emocional.",
    url: CONTACT.siteUrl,
    telephone: CONTACT.phone,
    email: CONTACT.email,
    address: {
      "@type": "PostalAddress",
      addressLocality: "CABA",
      addressRegion: "Buenos Aires",
      addressCountry: "AR",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: CONTACT.geo.latitude,
      longitude: CONTACT.geo.longitude,
    },
    areaServed: CONTACT.areaServed.map((area) => ({
      "@type": "City",
      name: area,
    })),
    medicalSpecialty: "Psicología Integrativa",
    priceRange: "$$",
    openingHours: CONTACT.hoursSchema,
    image: `${CONTACT.siteUrl}/images/og-image.jpg`,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5",
      reviewCount: String(testimonials.length),
      bestRating: "5",
      worstRating: "1",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ReviewSchema() {
  const reviews = testimonials.map((t) => ({
    "@context": "https://schema.org",
    "@type": "Review",
    author: {
      "@type": "Person",
      name: t.initials,
    },
    reviewRating: {
      "@type": "Rating",
      ratingValue: String(t.rating),
      bestRating: "5",
      worstRating: "1",
    },
    reviewBody: t.text,
    itemReviewed: {
      "@type": "ProfessionalService",
      name: t.service,
      provider: {
        "@type": "Person",
        name: "Belén Rivarola",
      },
    },
  }));

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(reviews) }}
    />
  );
}

export function WebSiteSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: CONTACT.siteName,
    url: CONTACT.siteUrl,
    inLanguage: "es-AR",
    description:
      "Psicóloga integrativa en Buenos Aires. Terapia individual, de pareja y orientación familiar.",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function ServiceSchema({
  name,
  description,
  url,
}: {
  name: string;
  description: string;
  url: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: `${CONTACT.siteUrl}${url}`,
    provider: {
      "@type": "Person",
      name: "Belén Rivarola",
      jobTitle: "Psicóloga",
      url: `${CONTACT.siteUrl}/sobre-mi`,
    },
    areaServed: CONTACT.areaServed.map((area) => ({
      "@type": "City",
      name: area,
    })),
    availableChannel: [
      {
        "@type": "ServiceChannel",
        serviceType: "Presencial",
        serviceLocation: {
          "@type": "Place",
          name: "Consultorio",
          address: {
            "@type": "PostalAddress",
            addressLocality: "CABA",
            addressRegion: "Buenos Aires",
            addressCountry: "AR",
          },
        },
      },
      {
        "@type": "ServiceChannel",
        serviceType: "Online",
        serviceUrl: CONTACT.siteUrl,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function PsychologistSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Belén Rivarola",
    jobTitle: "Licenciada en Psicología",
    url: `${CONTACT.siteUrl}/sobre-mi`,
    image: `${CONTACT.siteUrl}/images/og-image.jpg`,
    knowsAbout: [
      "Psicología Integrativa",
      "Terapia Individual",
      "Terapia de Pareja",
      "Orientación Familiar",
      "Ansiedad",
      "Autoestima",
      "Salud Mental",
    ],
    hasCredential: {
      "@type": "EducationalOccupationalCredential",
      credentialCategory: "Licenciatura en Psicología",
    },
    worksFor: {
      "@type": "ProfessionalService",
      name: CONTACT.siteName,
      url: CONTACT.siteUrl,
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function FAQSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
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
  dateModified,
  slug,
  image,
}: {
  title: string;
  description: string;
  date: string;
  dateModified?: string;
  slug: string;
  image?: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    datePublished: date,
    ...(dateModified && { dateModified }),
    author: {
      "@type": "Person",
      name: "Belén Rivarola",
      jobTitle: "Licenciada en Psicología",
      url: `${CONTACT.siteUrl}/sobre-mi`,
    },
    publisher: {
      "@type": "Organization",
      name: "Belén Rivarola - Psicóloga",
      logo: {
        "@type": "ImageObject",
        url: `${CONTACT.siteUrl}/images/og-image.jpg`,
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${CONTACT.siteUrl}/blog/${slug}`,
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
      item: `${CONTACT.siteUrl}${item.url}`,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
