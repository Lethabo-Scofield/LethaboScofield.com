import type { ReactNode } from "react";
import { articleMetadata, existingArticles } from "@/lib/site-metadata";

export const metadata = articleMetadata(existingArticles.find(({ slug }) => slug === "multimodal-embedding")!);

export default function ArticleLayout({ children }: { children: ReactNode }) {
  return children;
}
