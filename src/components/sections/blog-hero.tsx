import React from 'react';

/**
 * The hero section for the blog page, displaying the main title and subtitle.
 * This component relies on global styles for typography (h1, .text-subtitle)
 * defined in the main CSS file. It is designed to be placed within a
 * container that manages max-width and horizontal padding.
 */
const BlogHero = () => {
  return (
    <section className="text-center pt-24">
      <h1 className="mb-4 text-4xl font-bold text-gray-900">
        Welcome Fam
      </h1>
      <div className="content pb-20">
        <p className="text-subtitle text-gray-600 text-lg">
          My projects, experiments, and thoughts on AI, data, and innovation
        </p>
      </div>
    </section>
  );
};

export default BlogHero;
