import type { Metadata } from "next";
import { siteDescription, siteName } from "@/lib/site-metadata";
import Header from "@/components/sections/header";
import BlogHero from "@/components/sections/blog-hero";
import BlogPostList from "@/components/sections/blog-post-list";
import Footer from "@/components/sections/footer";

const title = "Lethabo Scofield | AI Engineering and Research";
const image = { url: "/images/profile-cover.png", alt: "Chalkboard with machine learning equations" };

export const metadata: Metadata = {
  title: { absolute: title },
  description: siteDescription,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", title, description: siteDescription, siteName, images: [image] },
  twitter: { card: "summary_large_image", title, description: siteDescription, images: [image] },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto max-w-[900px] px-5 md:px-10">
        <BlogHero />
        <BlogPostList />
      </main>
      <Footer />
    </div>
  );
}
