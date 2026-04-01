import Image from "next/image";
import { PortableText } from "@portabletext/react";
import { client } from "../../../sanity/lib/client";
import { getArtistInfoQuery } from "../../../sanity/lib/queries";
import { urlForImage } from "../../../sanity/lib/image";

export const revalidate = 60;

export default async function AboutPage() {
  let artist = null;
  try {
    artist = await client.fetch(getArtistInfoQuery);
  } catch (err) {
    console.error(err);
  }

  if (!artist) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        Please add artist information in Sanity Studio.
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
      <h1 className="text-4xl md:text-5xl font-serif text-gray-900 mb-16 text-center">
        About the Artist
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
        {/* Artist Image */}
        <div className="relative aspect-[3/4] w-full bg-gray-50">
          {artist.image && (
            <Image
              src={urlForImage(artist.image).url()}
              alt={artist.name || "Artist Image"}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          )}
        </div>

        {/* Info */}
        <div className="flex flex-col justify-center">
          <h2 className="text-3xl font-serif text-gray-900 mb-6">
            {artist.name}
          </h2>

          <div className="prose prose-gray font-light mb-12">
            {artist.bio ? (
              <PortableText value={artist.bio} />
            ) : (
              <p>Biography not available yet.</p>
            )}
          </div>

          {artist.exhibitions && (
            <div>
              <h3 className="text-xl font-serif text-gray-900 mb-4 border-b border-gray-100 pb-2">
                Exhibitions & Awards
              </h3>
              <div className="prose prose-sm prose-gray font-light">
                <PortableText value={artist.exhibitions} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
