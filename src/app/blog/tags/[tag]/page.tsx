import type { Metadata } from "next";
import { getAllTags, getPostsByTag } from "@/lib/blog";
import BlogCard from "@/components/BlogCard";
import { BreadcrumbSchema } from "@/components/SEO";
import Link from "next/link";

interface Props {
  params: Promise<{ tag: string }>;
}

export function generateStaticParams() {
  return getAllTags().map((tag) => ({
    tag: tag.toLowerCase(),
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { tag } = await params;
  const decodedTag = decodeURIComponent(tag);
  const displayTag = decodedTag.charAt(0).toUpperCase() + decodedTag.slice(1);

  return {
    title: `Artículos sobre ${displayTag}`,
    description: `Artículos y recursos sobre ${displayTag.toLowerCase()}. Psicología integrativa con la Lic. Belén Rivarola.`,
    alternates: {
      canonical: `/blog/tags/${tag}`,
    },
    openGraph: {
      title: `Artículos sobre ${displayTag} | Belén Rivarola - Psicóloga`,
      description: `Artículos y recursos sobre ${displayTag.toLowerCase()}.`,
    },
  };
}

export default async function TagPage({ params }: Props) {
  const { tag } = await params;
  const decodedTag = decodeURIComponent(tag);
  const posts = getPostsByTag(decodedTag);
  const displayTag = decodedTag.charAt(0).toUpperCase() + decodedTag.slice(1);

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Inicio", url: "/" },
          { name: "Blog", url: "/blog" },
          { name: displayTag, url: `/blog/tags/${tag}` },
        ]}
      />

      <div className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <Link
            href="/blog"
            className="text-rosa-dark text-sm hover:text-rosa transition-colors"
          >
            &larr; Volver al blog
          </Link>
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-texto mt-4 mb-4">
            {displayTag}
          </h1>
          <p className="text-texto-light max-w-xl mx-auto leading-relaxed">
            {posts.length} {posts.length === 1 ? "artículo" : "artículos"} sobre{" "}
            {displayTag.toLowerCase()}.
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
              No hay artículos con esta etiqueta todavía.
            </p>
          </div>
        )}
      </div>
    </>
  );
}
