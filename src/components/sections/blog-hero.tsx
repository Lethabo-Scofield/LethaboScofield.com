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
      <h1 className="mb-4">
        Connectionism
      </h1>
      <div className="content pb-20">
        <p className="text-subtitle">
          Shared science and news from the team
        </p>
      </div>
    </section>
  );
};

export default BlogHero;