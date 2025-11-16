import Link from 'next/link';

interface Post {
  date: string;
  title: string;
  description?: string;
  url: string;
}

const postsData: Post[] = [
  {
    date: 'Nov 15',
    title: 'Multimodal Embedding Generator',
    url: '/blogs/multimodal-embedding',
  },
];

const BlogPostList = () => {
  return (
    <div className="mt-12 px-4 sm:px-6">
      <ul className="space-y-6">
        {postsData.map((post) => (
          <li key={post.url} className="border-b border-gray-200 pb-4 last:border-none">
            <Link href={post.url} className="block md:flex md:items-start group">
              <time className="md:w-24 text-sm text-gray-500 mb-2 md:mb-0 md:flex-shrink-0">
                {post.date}
              </time>
              <div className="flex-1 md:pl-6">
                <h2 className="text-lg sm:text-xl font-semibold leading-tight text-gray-900 group-hover:text-gray-800">
                  {post.title}
                </h2>
                {post.description && (
                  <p className="mt-1 text-sm sm:text-base text-gray-600">
                    {post.description}
                  </p>
                )}
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default BlogPostList;
