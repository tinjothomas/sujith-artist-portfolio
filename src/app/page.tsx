import Link from "next/link";
import Image from "next/image";
import { client } from "../../sanity/lib/client";
import { getFeaturedArtworksQuery } from "../../sanity/lib/queries";
import { urlForImage } from "../../sanity/lib/image";

export const revalidate = 60;

export default async function Home() {
  let featuredWorks = [];
  try {
    featuredWorks = await client.fetch(getFeaturedArtworksQuery);
  } catch (err) {
    console.error(err);
  }

  return (
    <div className="flex flex-col items-center">
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 flex flex-col items-center text-center">
        <h1 className="text-5xl md:text-7xl font-serif tracking-tight text-gray-900 mb-6">
          Sujith Navam
        </h1>
        <p className="text-xl md:text-2xl text-gray-500 max-w-2xl font-light mb-10">
          Contemporary artist exploring the boundaries between light, space, and
          emotion through abstract forms.
        </p>
        <Link
          href="/works"
          className="inline-flex items-center justify-center px-8 py-3 text-sm font-medium tracking-wide text-white bg-black hover:bg-gray-900 transition-colors">
          Explore Works
        </Link>
      </section>

      <section className="w-full bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <h2 className="text-3xl font-serif text-gray-900">
              Featured Works
            </h2>
            <Link
              href="/works"
              className="text-sm tracking-wide text-gray-500 hover:text-black transition-colors underline underline-offset-4">
              View All
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-16">
            {featuredWorks.map((work: any) => (
              <Link
                key={work._id}
                href={`/works/${work.slug}`}
                className="group cursor-pointer flex flex-col">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-gray-200 mb-6">
                  {work.mainImage && (
                    <Image
                      src={urlForImage(work.mainImage).url()}
                      alt={work.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  )}
                  {work.isSold && (
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-xs tracking-wider uppercase text-gray-900 border border-gray-100/50">
                      Sold
                    </div>
                  )}
                </div>
                <h3 className="text-xl font-serif text-gray-900 mb-1">
                  {work.title}
                </h3>
                <p className="text-sm text-gray-500">
                  {work.medium} • {work.year}
                </p>
              </Link>
            ))}

            {featuredWorks.length === 0 && (
              <p className="text-gray-500 col-span-2 text-center py-12">
                No featured works found. Add some in Sanity Studio!
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
