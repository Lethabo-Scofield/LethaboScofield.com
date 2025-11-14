import Link from 'next/link';

interface Post {
  date: string;
  title: string;
  author: string;
  url: string;
}

const postsData: Post[] = [
  {
    date: 'Nov 7',
    title: 'Tinker: Call for Community Projects',
    author: 'Thinking Machines Lab',
    url: '/blog/call-for-community-projects/',
  },
  {
    date: 'Oct 29',
    title: 'Announcing Tinker Research and Teaching Grants',
    author: 'Thinking Machines Lab',
    url: '/blog/tinker-research-and-teaching-grants/',
  },
  {
    date: 'Oct 27',
    title: 'On-Policy Distillation',
    author: 'Kevin Lu in collaboration with others at Thinking Machines',
    url: '/blog/on-policy-distillation/',
  },
  {
    date: 'Oct 1',
    title: 'Announcing Tinker',
    author: 'Thinking Machines Lab',
    url: '/blog/announcing-tinker/',
  },
  {
    date: 'Sep 29',
    title: 'LoRA Without Regret',
    author: 'John Schulman in collaboration with others at Thinking Machines',
    url: '/blog/lora/',
  },
  {
    date: 'Sep 26',
    title: 'Modular Manifolds',
    author: 'Jeremy Bernstein',
    url: '/blog/modular-manifolds/',
  },
  {
    date: 'Sep 10',
    title: 'Defeating Nondeterminism in LLM Inference',
    author: 'Horace He in collaboration with others at Thinking Machines',
    url: '/blog/defeating-nondeterminism-in-llm-inference/',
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
                  {post.author}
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