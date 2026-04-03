import { groq } from 'next-sanity'

export const getFeaturedArtworksQuery = groq`
  *[_type == "artwork" && isFeatured == true] | order(_createdAt desc) {
    _id,
    title,
    "slug": slug.current,
    mainImage,
    medium,
    price,
    year,
    isSold,
    category->{
      title
    }
  }[0...4]
`

export const getAllArtworksQuery = groq`
  *[_type == "artwork"] | order(_createdAt desc) {
    _id,
    title,
    "slug": slug.current,
    mainImage,
    medium,
    price,
    year,
    isSold,
    category->{
      title
    }
  }
`

export const getArtworksForSaleQuery = groq`
  *[_type == "artwork" && isForSale == true] | order(_createdAt desc) {
    _id,
    title,
    "slug": slug.current,
    mainImage,
    medium,
    price,
    year,
    isSold,
    category->{
      title
    }
  }
`

export const getCategoriesQuery = groq`
  *[_type == "category"] | order(title asc) {
    _id,
    title
  }
`

export const getArtworkBySlugQuery = groq`
  *[_type == "artwork" && slug.current == $slug][0] {
    _id,
    title,
    "slug": slug.current,
    mainImage,
    medium,
    dimensions,
    year,
    price,
    isSold,
    description,
    category->{
      title
    }
  }
`

export const getArtistInfoQuery = groq`
  *[_type == "artist"][0] {
    name,
    bio,
    image,
    exhibitions
  }
`
