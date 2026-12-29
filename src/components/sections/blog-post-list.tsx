import { portfolioPosts } from '@/lib/portfolio-posts';
import Link from 'next/link';

interface Post {
  date: string;
  dateTime?: string;
  title: string;
  description?: string;
  url: string;
}

const postsData: Post[] = [
  ...portfolioPosts.map((post) => ({
    date: post.displayDate,
    dateTime: post.date,
    title: post.title,
    description: post.description,
    url: `/blogs/${post.slug}`,
  })),
  {
    date: '20 November 2025',
    dateTime: '2025-11-20',
    title: 'Deep Learning for Computer Vision: Human in the Loop Annotation',
    description: 'End to end workflow using YOLOv8 for automated detection with manual verification to produce high quality annotated datasets.',
    url: '/blogs/Object-Annotation'
  }
  ,
  {
    date: '16 November 2025',
    dateTime: '2025-11-16',
    title: 'Multimodal Embedding Generator',
    description: 'A walkthrough of how images and text are transformed into a unified vector space.',
    url: '/blogs/multimodal-embedding'
  }

];

const BlogPostList = () => {
  return (
    <div className="mt-16 px-4 sm:px-6 max-w-2xl mx-auto">
      <ul className="space-y-8 sm:space-y-10">
        {postsData.map((post) => (
          <li key={post.url} className="pb-5 border-b border-gray-200 last:border-none">
            <Link href={post.url} className="block group">
              <div className="flex flex-col sm:flex-row sm:items-start">
                <time dateTime={post.dateTime} className="text-sm text-gray-500 mb-2 sm:mb-0 sm:w-24">
                  {post.date}
                </time>

                <div className="flex-1 sm:pl-6">
                  <h2 className="text-lg sm:text-xl font-semibold text-gray-900 group-hover:text-gray-700">
                    {post.title}
                  </h2>

                  {post.description && (
                    <p className="mt-2 text-sm sm:text-base text-gray-600 leading-relaxed">
                      {post.description}
                    </p>
                  )}
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BlogPostList;
