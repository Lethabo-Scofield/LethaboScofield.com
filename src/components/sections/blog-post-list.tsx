import Link from 'next/link';

interface Post {
  date: string;
  title: string;
  description: string;
  url: string;
}

const postsData: Post[] = [
  {
    date: 'Nov 15',
    title: 'Multimodal Embedding Generator',
    description: 'Phase 1: Creating unified embeddings for images and text using CLIP for multimodal AI exploration.',
    url: '/blogs/multimodal-embedding',
  },
];

const BlogPostList = () => {
  return (
    <div className="post-group mt-16">
      <ul className="space-y-8">
        {postsData.map((post) => (
          <li key={post.url}>
            <Link href={post.url} className="post-item-link group block md:flex md:items-start">
              <time className="desktop-time hidden w-24 flex-shrink-0 text-sm leading-[1.4] text-secondary-text md:block">
                {post.date}
              </time>
              <div className="post-info flex-1 md:pl-8">
                <h2 className="post-title mb-1 text-[1.375rem] font-semibold leading-[1.3] tracking-[-0.01em] text-foreground transition-colors group-hover:text-black">
                  {post.title}
                </h2>
                <p className="author-date text-[0.9375rem] leading-normal text-secondary-text">
                  {post.description}
                  <span className="mobile-date-separator md:hidden">
                    <span className="separator mx-1.5">·</span>
                    <time>{post.date}</time>
                  </span>
                </p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BlogPostList;
