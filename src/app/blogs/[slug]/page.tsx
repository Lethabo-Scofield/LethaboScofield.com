import type { Metadata } from "next";
import { articleMetadata } from "@/lib/site-metadata";
import Image from "next/image";
import { notFound } from "next/navigation";
import Header from "@/components/sections/header";
import { portfolioPosts, type ArticleImage } from "@/lib/portfolio-posts";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return portfolioPosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = portfolioPosts.find((article) => article.slug === slug);
  if (!post) notFound();

  return articleMetadata({
    ...post,
    image: post.cover?.src ?? (slug === "evolve-the-harness" ? "/images/evolve-the-harness.png" : undefined),
  });
}

function renderParagraph(text: string) {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\(https?:\/\/[^)]+\))/g).map((part, index) => {
    if (part.startsWith("**")) {
      return <strong key={index}>{part.slice(2, -2)}</strong>;
    }

    const link = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    if (link) {
      const [, label, href] = link;
      return <a key={index} href={href} className="text-blue-600 underline hover:text-blue-800">{label}</a>;
    }

    return part;
  });
}

function ArticleFigure({ image, priority = false }: { image: ArticleImage; priority?: boolean }) {
  return (
    <figure>
      <Image
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        className="h-auto w-full rounded-lg"
        priority={priority}
      />
      {image.caption && <figcaption className="mt-2 text-sm text-gray-600">{image.caption}</figcaption>}
    </figure>
  );
}

export default async function PortfolioArticle({ params }: PageProps) {
  const { slug } = await params;
  const post = portfolioPosts.find((article) => article.slug === slug);
  if (!post) notFound();

  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 font-sans text-gray-900">
        <article className="space-y-12">
          <header className="space-y-3">
            <h1 className="text-3xl sm:text-4xl font-bold">{post.title}</h1>
            <p className="text-sm text-gray-500">
              {post.dateLabel.slice(0, -post.displayDate.length)}
              <time dateTime={post.date}>{post.displayDate}</time>
            </p>
          </header>
          {post.cover && <ArticleFigure image={post.cover} priority />}
          {post.slug === "evolve-the-harness" && (
            <figure>
              <Image
                src="/images/evolve-the-harness.png"
                alt="Harness optimisation loop showing how proposed code is evaluated on tasks and how the results inform the next iteration"
                width={1774}
                height={887}
                className="rounded-lg w-full h-auto object-cover"
              />
            </figure>
          )}
          {post.sections.map((section) => (
            <section key={section.heading ?? "intro"} className={section.heading ? "space-y-6" : "space-y-4"}>
              {section.heading && <h2 className="text-2xl font-semibold">{section.heading}</h2>}
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph} className="text-lg leading-relaxed">{renderParagraph(paragraph)}</p>
              ))}
              {section.images?.length === 2 && section.images.every(({ width, height }) => height > width) ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {section.images.map((image) => <ArticleFigure key={image.src} image={image} />)}
                </div>
              ) : section.images?.map((image) => <ArticleFigure key={image.src} image={image} />)}
            </section>
          ))}
        </article>
      </main>
    </>
  );
}
