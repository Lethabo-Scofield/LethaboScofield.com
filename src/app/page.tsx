import Header from "@/components/sections/header";
import BlogHero from "@/components/sections/blog-hero";
import BlogPostList from "@/components/sections/blog-post-list";
import Footer from "@/components/sections/footer";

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