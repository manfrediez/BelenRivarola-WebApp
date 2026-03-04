import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllSlugs, getPostBySlug } from "@/lib/blog";
import { BlogPostSchema, BreadcrumbSchema } from "@/components/SEO";
import { remark } from "remark";
import html from "remark-html";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: post.title,
    description: post.description,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title: `${post.title} | Belén Rivarola - Psicóloga`,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      ...(post.dateModified && { modifiedTime: post.dateModified }),
      authors: ["Belén Rivarola"],
      tags: post.tags,
      ...(post.image && { images: [post.image] }),
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) notFound();

  const result = await remark().use(html).process(post.content);
  const contentHtml = result.toString();

  return (
    <>
      <BlogPostSchema
        title={post.title}
        description={post.description}
        date={post.date}
        dateModified={post.dateModified}
        slug={post.slug}
        image={post.image}
      />
      <BreadcrumbSchema
        items={[
          { name: "Inicio", url: "/" },
          { name: "Blog", url: "/blog" },
          { name: post.title, url: `/blog/${post.slug}` },
        ]}
      />

      <article className="max-w-3xl mx-auto px-4 py-16">
        <div className="mb-8">
          <Link
            href="/blog"
            className="text-rosa-dark text-sm hover:text-rosa transition-colors"
          >
            &larr; Volver al blog
          </Link>
        </div>

        {post.image && (
          <div className="relative w-full h-64 md:h-80 rounded-2xl overflow-hidden mb-10">
            <Image
              src={post.image}
              alt={post.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 768px"
              priority
            />
          </div>
        )}

        <header className="mb-10">
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-texto leading-tight mb-4">
            {post.title}
          </h1>
          <div className="flex items-center gap-3 text-sm text-texto-light">
            <time dateTime={post.date}>
              {new Date(post.date).toLocaleDateString("es-AR", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <span>&middot;</span>
            <span>{post.readingTime}</span>
          </div>
          {post.tags && (
            <div className="flex flex-wrap gap-2 mt-4">
              {post.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/blog/tags/${tag.toLowerCase()}`}
                  className="bg-verde/10 text-verde-dark text-xs px-2 py-1 rounded-full hover:bg-verde/20 transition-colors"
                >
                  {tag}
                </Link>
              ))}
            </div>
          )}
        </header>

        <div
          className="prose prose-lg max-w-none"
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />

        <div className="border-t border-rosa/20 mt-12 pt-8 text-center">
          <p className="text-texto-light mb-4">
            ¿Te gustaría hablar sobre este tema en terapia?
          </p>
          <Link
            href="/turnos"
            className="inline-block bg-rosa text-white px-8 py-3 rounded-full font-medium hover:bg-rosa-dark transition-colors"
          >
            Reservá tu turno
          </Link>
        </div>
      </article>
    </>
  );
}
