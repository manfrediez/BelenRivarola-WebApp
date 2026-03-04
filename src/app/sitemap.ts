import type { MetadataRoute } from "next";
import { getAllPosts, getAllTags } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://belenrivarola.com";

  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date("2025-03-01"), changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/sobre-mi`, lastModified: new Date("2025-01-15"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/servicios`, lastModified: new Date("2025-01-15"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/servicios/terapia-individual`, lastModified: new Date("2025-01-15"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/servicios/terapia-de-pareja`, lastModified: new Date("2025-01-15"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/servicios/orientacion-familiar`, lastModified: new Date("2025-01-15"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/blog`, lastModified: new Date("2025-03-01"), changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/turnos`, lastModified: new Date("2025-01-15"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${baseUrl}/contacto`, lastModified: new Date("2025-01-15"), changeFrequency: "monthly", priority: 0.7 },
  ];

  const posts = getAllPosts();
  const blogPosts: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.dateModified ?? post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const tags = getAllTags();
  const tagPages: MetadataRoute.Sitemap = tags.map((tag) => ({
    url: `${baseUrl}/blog/tags/${encodeURIComponent(tag.toLowerCase())}`,
    lastModified: new Date("2025-03-01"),
    changeFrequency: "weekly" as const,
    priority: 0.4,
  }));

  return [...staticPages, ...blogPosts, ...tagPages];
}
