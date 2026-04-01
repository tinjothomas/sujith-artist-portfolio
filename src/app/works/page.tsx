import { client } from "../../../sanity/lib/client";
import {
  getAllArtworksQuery,
  getCategoriesQuery,
} from "../../../sanity/lib/queries";
import WorksClient from "./WorksClient";

export const revalidate = 60;

export default async function WorksPage() {
  let works = [];
  let categories = [];
  try {
    const data = await Promise.all([
      client.fetch(getAllArtworksQuery),
      client.fetch(getCategoriesQuery),
    ]);
    works = data[0];
    categories = data[1];
  } catch (err) {
    console.error(err);
  }

  return <WorksClient works={works} categories={categories} />;
}
