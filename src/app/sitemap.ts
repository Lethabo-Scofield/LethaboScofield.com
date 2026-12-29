import type { MetadataRoute } from "next";
import { portfolioPosts } from "@/lib/portfolio-posts";
import { existingArticles, siteUrl } from "@/lib/site-metadata";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["/", "/about", "/connect"].map((route) => ({ url: `${siteUrl}${route}` })),
    ...[...existingArticles, ...portfolioPosts].map(({ slug }) => ({ url: `${siteUrl}/blogs/${slug}` })),
  ];
}
