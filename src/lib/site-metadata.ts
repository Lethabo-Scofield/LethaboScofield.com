import type { Metadata } from "next";

export const siteUrl = "https://lethaboscofield.web.app";
export const siteName = "Lethabo Scofield";
export const siteDescription =
  "Research, projects, and writing by Lethabo Scofield on artificial intelligence, machine learning, financial computing, and software engineering.";

export const existingArticles = [
  {
    "slug": "Object-Annotation",
    "title": "Deep Learning for Computer Vision: Human in the Loop Annotation",
    "description": "An end-to-end workflow using YOLOv8 for automated object detection and human verification of annotated datasets.",
    "date": "2025-11-20"
  },
  {
    "slug": "multimodal-embedding",
    "title": "Multimodal Embedding Generator",
    "description": "A walkthrough of how CLIP transforms images and text into a shared vector space for multimodal search.",
    "date": "2025-11-16",
    "image": "/images/multimodal_header.png"
  }
];

type ArticleMetadata = {
  slug: string;
  title: string;
  description: string;
  date: string;
  image?: string;
};

export function articleMetadata({ slug, title, description, date, image }: ArticleMetadata): Metadata {
  const url = `/blogs/${slug}`;
  const images = image ? [{ url: image, alt: title }] : undefined;

  return {
    title,
    description,
    alternates: { canonical: url },
    authors: [{ name: siteName, url: "/about" }],
    openGraph: {
      type: "article",
      siteName,
      url,
      title,
      description,
      publishedTime: date,
      authors: [`${siteUrl}/about`],
      images,
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      images,
    },
  };
}
