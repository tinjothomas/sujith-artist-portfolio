import { client } from "../../../../sanity/lib/client";
import { getArtworkBySlugQuery } from "../../../../sanity/lib/queries";
import DetailClient from "./DetailClient";
import { notFound } from "next/navigation";

export const revalidate = 60;

export default async function ArtworkDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  let work = null;
  try {
    work = await client.fetch(getArtworkBySlugQuery, { slug });
  } catch (err) {
    console.error(err);
  }

  if (!work) {
    notFound();
  }

  return <DetailClient work={work} />;
}
