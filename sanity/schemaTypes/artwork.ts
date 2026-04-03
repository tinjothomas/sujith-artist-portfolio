import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'artwork',
  title: 'Artwork',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title', maxLength: 96 },
    }),
    defineField({
      name: 'mainImage',
      title: 'Main Image',
      type: 'image',
      options: { hotspot: true },
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'reference',
      to: [{ type: 'category' }],
    }),
    defineField({
      name: 'medium',
      title: 'Medium',
      type: 'string',
      description: 'e.g. Watercolor on Paper, Acrylic on Canvas',
    }),
    defineField({
      name: 'dimensions',
      title: 'Dimensions',
      type: 'string',
      description: 'e.g. 24 x 36 inches',
    }),
    defineField({
      name: 'year',
      title: 'Year',
      type: 'string',
    }),
    defineField({
      name: 'price',
      title: 'Price (₹)',
      type: 'number',
    }),
    defineField({
      name: 'isSold',
      title: 'Sold Status',
      type: 'boolean',
      description: 'Check this if the artwork has been sold.',
      initialValue: false,
    }),
    defineField({
      name: 'isForSale',
      title: 'For Sale',
      type: 'boolean',
      description: 'Check this if the artwork is available for sale. This will display it on the Artworks for Sale page, even if it is marked as sold.',
      initialValue: false,
    }),
    defineField({
      name: 'isFeatured',
      title: 'Featured on Home Page?',
      type: 'boolean',
      initialValue: false,
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'array',
      of: [{ type: 'block' }],
    }),
  ],
})
