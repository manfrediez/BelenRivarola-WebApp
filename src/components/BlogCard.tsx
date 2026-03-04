import Image from "next/image";
import Link from "next/link";
import type { BlogPostMeta } from "@/lib/blog";

export default function BlogCard({ post }: { post: BlogPostMeta }) {
  return (
    <article className="bg-white border border-rosa/10 rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
      {post.image && (
        <div className="relative h-48">
          <Image
            src={post.image}
            alt={post.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      )}
      <div className="p-6">
        <div className="flex items-center gap-3 text-xs text-texto-light mb-3">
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
        <h3 className="font-serif text-lg font-bold text-texto mb-2">
          <Link
            href={`/blog/${post.slug}`}
            className="hover:text-rosa-dark transition-colors"
          >
            {post.title}
          </Link>
        </h3>
        <p className="text-texto-light text-sm leading-relaxed mb-4">
          {post.description}
        </p>
        {post.tags && (
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="bg-verde/10 text-verde-dark text-xs px-2 py-1 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
