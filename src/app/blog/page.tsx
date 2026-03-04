import type { Metadata } from "next";
import { getAllPosts } from "@/lib/blog";
import BlogCard from "@/components/BlogCard";
import { BreadcrumbSchema } from "@/components/SEO";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Artículos sobre psicología, bienestar emocional, ansiedad, autoestima y más. Recursos para acompañarte en tu proceso.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Blog | Belén Rivarola - Psicóloga",
    description:
      "Artículos sobre psicología y bienestar emocional.",
  },
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Inicio", url: "/" },
          { name: "Blog", url: "/blog" },
        ]}
      />

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-texto mb-4">
            Blog
          </h1>
          <p className="text-texto-light max-w-xl mx-auto leading-relaxed">
            Artículos y reflexiones sobre psicología, bienestar emocional y
            herramientas para tu día a día.
          </p>
        </div>

        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-texto-light">
              Próximamente nuevos artículos. ¡Volvé pronto!
            </p>
          </div>
        )}
      </div>
    </>
  );
}
