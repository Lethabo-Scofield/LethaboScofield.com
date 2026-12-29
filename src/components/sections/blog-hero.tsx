import Image from "next/image";

const BlogHero = () => {
  return (
    <section aria-labelledby="profile-name" className="mt-8 overflow-hidden rounded-2xl bg-background sm:mt-12">
      <div className="relative aspect-[3/1] bg-slate-800 sm:aspect-[4/1]">
        <Image
          src="/images/profile-cover.png"
          alt=""
          fill
          sizes="(max-width: 900px) 100vw, 820px"
          className="object-cover"
          priority
        />
      </div>

      <div className="relative px-5 pb-6 sm:px-8 sm:pb-8">
        <div className="relative -mt-16 size-32 overflow-hidden rounded-full border-4 border-white bg-slate-100 shadow-sm sm:-mt-22 sm:size-44">
          <Image
            src="/images/profile-photo.png"
            alt="Lethabo Innocent Makonto (Scofield)"
            fill
            sizes="(min-width: 640px) 168px, 120px"
            className="object-cover object-center"
          />
        </div>
        <h1 id="profile-name" className="mt-3 text-2xl font-bold text-gray-900 sm:text-3xl">
          Lethabo Innocent Makonto (Scofield)
        </h1>
        <p className="mt-2 text-base text-gray-600 sm:text-lg">
          My projects, experiments, and thoughts on AI, data, and innovation
        </p>
      </div>
    </section>
  );
};

export default BlogHero;
