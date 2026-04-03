import { client } from "../../../sanity/lib/client";
import {
  getArtworksForSaleQuery,
  getCategoriesQuery,
} from "../../../sanity/lib/queries";
import WorksClient from "../works/WorksClient";

export const revalidate = 60;

export default async function PaintingsForSalePage() {
  let works = [];
  let categories = [];
  try {
    const data = await Promise.all([
      client.fetch(getArtworksForSaleQuery),
      client.fetch(getCategoriesQuery),
    ]);
    works = data[0];
    categories = data[1];
  } catch (err) {
    console.error(err);
  }

  return (
    <div className="pt-20">
      <WorksClient works={works} categories={categories} />
    </div>
  );
}
